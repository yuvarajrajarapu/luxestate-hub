import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { validateEnquiryInput } from '../src/lib/enquiry-validation.js';
import { getAdminServices, Timestamp } from './_shared/firebase-admin.js';
import { HttpError, errorResponse, jsonResponse, readJsonBody } from './_shared/http.js';

const MAX_BODY_BYTES = 4096;
const RATE_WINDOW_MS = 60 * 60 * 1000;

interface RateLimitDocument {
  count?: number;
  windowStartedAt?: Timestamp;
}

function getRateLimitSecret(): string {
  const secret = process.env.ENQUIRY_RATE_LIMIT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('ENQUIRY_RATE_LIMIT_SECRET must contain at least 32 characters.');
  }
  return secret;
}

function rateLimitId(secret: string, value: string): string {
  return createHmac('sha256', secret).update(value).digest('hex');
}

function getClientAddress(request: Request): string {
  const realAddress = request.headers.get('x-real-ip')?.trim();
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  for (const candidate of [realAddress, forwarded]) {
    if (candidate && isIP(candidate)) return candidate;
  }
  return 'unknown';
}

function nextRateLimitState(
  value: RateLimitDocument | undefined,
  maximum: number,
  now: number
): { count: number; windowStartedAt: Timestamp; expiresAt: Timestamp } {
  const windowStartedAt = value?.windowStartedAt?.toMillis() ?? 0;
  const isExpired = now - windowStartedAt >= RATE_WINDOW_MS;
  const count = isExpired ? 1 : Number(value?.count || 0) + 1;
  if (count > maximum) {
    throw new HttpError(429, 'Too many enquiries. Please try again later.', {
      'Retry-After': String(Math.max(1, Math.ceil((windowStartedAt + RATE_WINDOW_MS - now) / 1000))),
    });
  }

  const start = isExpired ? now : windowStartedAt;
  return {
    count,
    windowStartedAt: Timestamp.fromMillis(start),
    expiresAt: Timestamp.fromMillis(start + 24 * RATE_WINDOW_MS),
  };
}

async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  }
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return jsonResponse({ error: 'Content-Type must be application/json.' }, 415);
  }

  try {
    const body = await readJsonBody<unknown>(request, MAX_BODY_BYTES);
    const validation = validateEnquiryInput(body);
    if (!validation.data) {
      return jsonResponse({ error: 'Please correct the highlighted fields.', fields: validation.errors }, 400);
    }

    const idempotencyKey = request.headers.get('idempotency-key') || '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
      throw new HttpError(400, 'A valid idempotency key is required.');
    }

    const secret = getRateLimitSecret();
    const { db } = getAdminServices();
    const enquiryId = rateLimitId(secret, `idempotency:${idempotencyKey}`);
    const enquiryRef = db.collection('customerEnquiries').doc(enquiryId);
    const ipRef = db.collection('enquiryRateLimits').doc(
      rateLimitId(secret, `ip:${getClientAddress(request)}`)
    );
    const phoneRef = db.collection('enquiryRateLimits').doc(
      rateLimitId(secret, `phone:${validation.data.phone}`)
    );
    const now = Date.now();

    const created = await db.runTransaction(async (transaction) => {
      const [existing, ipSnapshot, phoneSnapshot] = await transaction.getAll(enquiryRef, ipRef, phoneRef);
      if (existing.exists) return false;

      const ipState = nextRateLimitState(
        ipSnapshot.data() as RateLimitDocument | undefined,
        5,
        now
      );
      const phoneState = nextRateLimitState(
        phoneSnapshot.data() as RateLimitDocument | undefined,
        2,
        now
      );
      const input = validation.data!;

      transaction.create(enquiryRef, {
        name: input.name,
        phoneE164: input.phone,
        email: input.email,
        searchName: input.name.toLocaleLowerCase(),
        searchPhone: input.phone.replace(/\D/g, ''),
        searchEmail: input.email || '',
        status: 'new',
        readByUids: [],
        createdAt: Timestamp.fromMillis(now),
      });
      transaction.set(ipRef, ipState);
      transaction.set(phoneRef, phoneState);
      return true;
    });

    return jsonResponse(
      { success: true, enquiryId, duplicate: !created },
      created ? 201 : 200
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export default { fetch: handler };
