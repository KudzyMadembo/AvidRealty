/**
 * Admin auth — two accounts (Admin, Craig) with PBKDF2 password hashing.
 * Default passwords come from env; changed passwords are stored as salted hashes only.
 */

const CREDENTIALS_KEY = 'avid_admin_credentials_v1';
const SESSION_KEY = 'avid_admin_session';
const TOKEN_KEY = 'avid_github_token';

const PBKDF2_ITERATIONS = 120_000;
const HASH_BITS = 256;

export const ADMIN_ACCOUNTS = [
  {
    id: 'admin',
    displayName: 'Admin',
    envKey: 'VITE_ADMIN_PASSWORD',
  },
  {
    id: 'craig',
    displayName: 'Craig',
    envKey: 'VITE_CRAIG_PASSWORD',
  },
];

function getDefaultPassword(accountId) {
  const account = ADMIN_ACCOUNTS.find((a) => a.id === accountId);
  if (!account) return '';
  const fromEnv = import.meta.env[account.envKey];
  if (fromEnv) return String(fromEnv);
  // Craig falls back to admin password only if Craig secret is unset
  if (accountId === 'craig') {
    return String(import.meta.env.VITE_ADMIN_PASSWORD ?? '');
  }
  return '';
}

function bufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary);
}

function base64ToBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Derive a salted PBKDF2-SHA-256 hash. Never store plaintext passwords. */
export async function hashPassword(password, saltBase64) {
  const salt = saltBase64
    ? new Uint8Array(base64ToBuffer(saltBase64))
    : crypto.getRandomValues(new Uint8Array(16));

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations: PBKDF2_ITERATIONS,
    },
    keyMaterial,
    HASH_BITS,
  );

  return {
    algorithm: 'PBKDF2-SHA256',
    iterations: PBKDF2_ITERATIONS,
    salt: bufferToBase64(salt.buffer),
    hash: bufferToBase64(bits),
  };
}

export async function verifyPassword(password, credential) {
  if (!credential?.salt || !credential?.hash) return false;
  const next = await hashPassword(password, credential.salt);
  return timingSafeEqual(next.hash, credential.hash)
    && next.iterations === (credential.iterations ?? PBKDF2_ITERATIONS);
}

function readStore() {
  try {
    const raw = localStorage.getItem(CREDENTIALS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {};
}

function writeStore(store) {
  localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(store));
}

/** Ensure each account has a salted hash (from env default if none saved yet). */
export async function ensureCredentials() {
  const store = readStore();
  let changed = false;

  for (const account of ADMIN_ACCOUNTS) {
    if (store[account.id]?.hash && store[account.id]?.salt) continue;
    const password = getDefaultPassword(account.id);
    if (!password) continue;
    store[account.id] = {
      ...(await hashPassword(password)),
      updatedAt: new Date().toISOString(),
      fromDefault: true,
    };
    changed = true;
  }

  if (changed) writeStore(store);
  return store;
}

export function isAdminEnabled() {
  return ADMIN_ACCOUNTS.some((a) => Boolean(getDefaultPassword(a.id)))
    || Object.keys(readStore()).length > 0;
}

export function getSessionUser() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.id) return null;
    const account = ADMIN_ACCOUNTS.find((a) => a.id === parsed.id);
    if (!account) return null;
    return { id: account.id, displayName: account.displayName };
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  if (!isAdminEnabled()) return false;
  return Boolean(getSessionUser());
}

export async function login(username, password) {
  const id = String(username || '').trim().toLowerCase();
  const account = ADMIN_ACCOUNTS.find((a) => a.id === id);
  if (!account || !password) return { ok: false, error: 'Enter your username and password.' };

  await ensureCredentials();
  const store = readStore();
  let credential = store[id];

  if (!credential?.hash) {
    const defaultPw = getDefaultPassword(id);
    if (!defaultPw) return { ok: false, error: 'This account is not configured.' };
    credential = await hashPassword(defaultPw);
    store[id] = { ...credential, updatedAt: new Date().toISOString(), fromDefault: true };
    writeStore(store);
  }

  const valid = await verifyPassword(password, credential);
  if (!valid) return { ok: false, error: 'Incorrect username or password.' };

  sessionStorage.setItem(SESSION_KEY, JSON.stringify({
    id: account.id,
    displayName: account.displayName,
    at: Date.now(),
  }));
  // Migrate legacy flag if present
  sessionStorage.removeItem('avid_admin_auth');
  return { ok: true, user: { id: account.id, displayName: account.displayName } };
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem('avid_admin_auth');
}

/**
 * Change password for the signed-in user.
 * Stores only a salted PBKDF2 hash in localStorage (never plaintext).
 */
export async function changePassword(currentPassword, newPassword) {
  const user = getSessionUser();
  if (!user) return { ok: false, error: 'Not signed in.' };
  if (!newPassword || newPassword.length < 8) {
    return { ok: false, error: 'New password must be at least 8 characters.' };
  }
  if (currentPassword === newPassword) {
    return { ok: false, error: 'New password must be different from the current one.' };
  }

  await ensureCredentials();
  const store = readStore();
  const credential = store[user.id];
  if (!credential) return { ok: false, error: 'Account credentials not found.' };

  const valid = await verifyPassword(currentPassword, credential);
  if (!valid) return { ok: false, error: 'Current password is incorrect.' };

  store[user.id] = {
    ...(await hashPassword(newPassword)),
    updatedAt: new Date().toISOString(),
    fromDefault: false,
  };
  writeStore(store);
  return { ok: true };
}

/** Reset an account to the env default password (admin recovery). */
export async function resetPasswordToDefault(accountId) {
  const password = getDefaultPassword(accountId);
  if (!password) return { ok: false, error: 'No default password configured in environment.' };
  const store = readStore();
  store[accountId] = {
    ...(await hashPassword(password)),
    updatedAt: new Date().toISOString(),
    fromDefault: true,
  };
  writeStore(store);
  return { ok: true };
}

export function getGithubToken() {
  return sessionStorage.getItem(TOKEN_KEY) ?? '';
}

export function setGithubToken(token) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token.trim());
  else sessionStorage.removeItem(TOKEN_KEY);
}

export function hasGithubToken() {
  return Boolean(getGithubToken());
}
