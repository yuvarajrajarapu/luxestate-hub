import type { Query } from 'firebase-admin/firestore';
import { getAdminServices, FieldValue, requireAdmin, Timestamp } from '../_shared/firebase-admin.js';
import { HttpError, errorResponse, jsonResponse, readJsonBody } from '../_shared/http.js';

const PAGE_SIZE_MAX = 50;

function isValidEnquiryId(value: string): boolean {
  return /^[a-f0-9]{64}$/.test(value);
}

interface EnquiryDocument {
  name?: string;
  phoneE164?: string;
  email?: string | null;
  status?: string;
  readByUids?: string[];
  createdAt?: Timestamp;
}

function serializeEnquiry(
  id: string,
  data: EnquiryDocument,
  adminUid: string
) {
  return {
    id,
    name: data.name || '',
    phone: data.phoneE164 || '',
    email: data.email || '',
    status: data.status || 'new',
    isRead: Array.isArray(data.readByUids) && data.readByUids.includes(adminUid),
    createdAt: data.createdAt?.toDate().toISOString() || null,
  };
}

async function getEnquiry(request: Request, adminUid: string): Promise<Response> {
  const { db } = getAdminServices();
  const url = new URL(request.url);
  const enquiryId = url.searchParams.get('id');
  if (enquiryId) {
    if (!isValidEnquiryId(enquiryId)) throw new HttpError(400, 'Invalid enquiry ID.');
    const snapshot = await db.collection('customerEnquiries').doc(enquiryId).get();
    if (!snapshot.exists) throw new HttpError(404, 'Enquiry not found.');
    return jsonResponse({
      enquiry: serializeEnquiry(enquiryId, snapshot.data() as EnquiryDocument, adminUid),
    });
  }

  const rawLimit = Number(url.searchParams.get('limit') || 25);
  const pageSize = Number.isInteger(rawLimit) ? Math.min(Math.max(rawLimit, 1), PAGE_SIZE_MAX) : 25;
  const search = (url.searchParams.get('search') || '').trim().slice(0, 100);
  const requestedSearchType = url.searchParams.get('searchType');
  const cursor = url.searchParams.get('cursor');
  const collection = db.collection('customerEnquiries');
  let resultsQuery: Query = collection;

  if (search) {
    const digits = search.replace(/\D/g, '');
    const inferredSearchType = /^[+()\d\s-]+$/.test(search) && digits.length > 0
      ? 'phone'
      : search.includes('@') ? 'email' : 'name';
    const searchType = requestedSearchType || inferredSearchType;
    if (!['name', 'phone', 'email'].includes(searchType)) {
      throw new HttpError(400, 'Search type must be name, phone, or email.');
    }
    if (searchType === 'phone' && digits.length === 0) {
      throw new HttpError(400, 'Enter at least one digit to search phone numbers.');
    }
    const field = searchType === 'phone'
      ? 'searchPhone'
      : searchType === 'email' ? 'searchEmail' : 'searchName';
    const term = searchType === 'phone' ? digits : search.toLocaleLowerCase();
    resultsQuery = collection
      .where(field, '>=', term)
      .where(field, '<=', `${term}\uf8ff`)
      .orderBy(field, 'asc');
  } else {
    resultsQuery = collection.orderBy('createdAt', 'desc');
  }

  if (cursor) {
    if (!isValidEnquiryId(cursor)) throw new HttpError(400, 'Invalid enquiry page cursor.');
    const cursorSnapshot = await collection.doc(cursor).get();
    if (!cursorSnapshot.exists) throw new HttpError(400, 'The enquiry page cursor has expired.');
    resultsQuery = resultsQuery.startAfter(cursorSnapshot);
  }

  const snapshot = await resultsQuery.limit(pageSize + 1).get();
  const page = snapshot.docs.slice(0, pageSize);
  return jsonResponse({
    enquiries: page.map((document) =>
      serializeEnquiry(document.id, document.data() as EnquiryDocument, adminUid)
    ),
    nextCursor: snapshot.docs.length > pageSize ? page[page.length - 1]?.id || null : null,
  });
}

async function getNewEnquiryCount(): Promise<Response> {
  const { db } = getAdminServices();
  const snapshot = await db
    .collection('customerEnquiries')
    .where('status', '==', 'new')
    .count()
    .get();
  return jsonResponse({ newCount: snapshot.data().count });
}

async function updateEnquiry(request: Request, adminUid: string): Promise<Response> {
  const body = await readJsonBody<{
    id?: unknown;
    status?: unknown;
    markRead?: unknown;
  }>(request, 2048);
  if (!body || typeof body !== 'object' || typeof body.id !== 'string' || !isValidEnquiryId(body.id)) {
    throw new HttpError(400, 'A valid enquiry ID is required.');
  }

  const allowedFields = new Set(['id', 'status', 'markRead']);
  if (Object.keys(body).some((key) => !allowedFields.has(key))) {
    throw new HttpError(400, 'The request contains unsupported fields.');
  }

  const hasStatus = body.status !== undefined;
  const hasRead = body.markRead === true;
  const actionCount = Number(hasStatus) + Number(hasRead);
  if (actionCount !== 1) throw new HttpError(400, 'Submit one enquiry action at a time.');

  if (hasStatus && !['new', 'contacted', 'closed'].includes(String(body.status))) {
    throw new HttpError(400, 'Invalid enquiry status.');
  }

  const { db } = getAdminServices();
  const reference = db.collection('customerEnquiries').doc(body.id);
  const snapshot = await reference.get();
  if (!snapshot.exists) throw new HttpError(404, 'Enquiry not found.');

  if (hasStatus) {
    await reference.update({
      status: body.status,
      statusUpdatedAt: Timestamp.now(),
      statusUpdatedBy: adminUid,
    });
  } else {
    await reference.update({ readByUids: FieldValue.arrayUnion(adminUid) });
  }

  return jsonResponse({ success: true });
}

async function handler(request: Request): Promise<Response> {
  try {
    const admin = await requireAdmin(request);

    if (request.method === 'GET') {
      const url = new URL(request.url);
      if (url.searchParams.get('summary') === '1') return await getNewEnquiryCount();
      return await getEnquiry(request, admin.uid);
    }
    if (request.method === 'PATCH') return await updateEnquiry(request, admin.uid);
    return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'GET, PATCH' });
  } catch (error) {
    return errorResponse(error);
  }
}

export default { fetch: handler };
