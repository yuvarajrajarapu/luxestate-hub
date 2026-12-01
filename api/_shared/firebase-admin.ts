import { cert, getApps, initializeApp, type App, type ServiceAccount } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore, Timestamp } from 'firebase-admin/firestore';
import { HttpError } from './http.js';

let adminApp: App | undefined;

export function getAdminApp(): App {
  if (adminApp) return adminApp;
  if (getApps().length > 0) {
    adminApp = getApps()[0];
    return adminApp;
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!serviceAccountJson) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');
  }

  let serviceAccount: ServiceAccount;
  try {
    const parsed = JSON.parse(serviceAccountJson) as {
      project_id?: unknown;
      client_email?: unknown;
      private_key?: unknown;
    };
    if (
      typeof parsed.project_id !== 'string' ||
      typeof parsed.client_email !== 'string' ||
      typeof parsed.private_key !== 'string'
    ) {
      throw new Error('Missing service account values.');
    }
    serviceAccount = {
      projectId: parsed.project_id,
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key,
    };
  } catch {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON must contain valid service-account JSON.');
  }

  const projectId = process.env.FIREBASE_PROJECT_ID || serviceAccount.projectId;
  if (projectId !== serviceAccount.projectId) {
    throw new Error('FIREBASE_PROJECT_ID does not match the service account project.');
  }

  adminApp = initializeApp({
    credential: cert(serviceAccount),
    projectId,
  });
  return adminApp;
}

export function getAdminServices() {
  const app = getAdminApp();
  return {
    auth: getAuth(app),
    db: getFirestore(app),
  };
}

export async function requireAdmin(request: Request): Promise<{ uid: string; email: string | null }> {
  const authorization = request.headers.get('authorization') || '';
  const match = /^Bearer ([^\s]+)$/i.exec(authorization);
  if (!match) throw new HttpError(401, 'Authentication is required.');

  const { auth, db } = getAdminServices();
  let decodedToken;
  try {
    decodedToken = await auth.verifyIdToken(match[1], true);
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String(error.code)
        : '';
    if (
      code.startsWith('auth/invalid') ||
      code === 'auth/id-token-expired' ||
      code === 'auth/id-token-revoked' ||
      code === 'auth/user-disabled' ||
      code === 'auth/user-not-found' ||
      code === 'auth/argument-error'
    ) {
      throw new HttpError(401, 'Authentication token is invalid or expired.');
    }
    throw error;
  }

  const userSnapshot = await db.collection('users').doc(decodedToken.uid).get();
  if (userSnapshot.data()?.role !== 'admin') {
    throw new HttpError(403, 'Administrator access is required.');
  }

  return { uid: decodedToken.uid, email: decodedToken.email || null };
}

export { FieldValue, Timestamp };
