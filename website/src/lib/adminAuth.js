const AUTH_KEY = 'avid_admin_auth';
const TOKEN_KEY = 'avid_github_token';

export function getAdminPassword() {
  return import.meta.env.VITE_ADMIN_PASSWORD ?? '';
}

export function isAdminEnabled() {
  return Boolean(getAdminPassword());
}

export function isAuthenticated() {
  if (!isAdminEnabled()) return false;
  return sessionStorage.getItem(AUTH_KEY) === '1';
}

export function login(password) {
  if (password === getAdminPassword()) {
    sessionStorage.setItem(AUTH_KEY, '1');
    return true;
  }
  return false;
}

export function logout() {
  sessionStorage.removeItem(AUTH_KEY);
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
