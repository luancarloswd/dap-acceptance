/**
 * Demo sign-in: any e-mail with a password of 4+ characters. This site is a disposable sample with no backend, so the
 * session is only a flag in sessionStorage. Never reuse it for a real product.
 */
const KEY = 'acme-user';

export function signIn(email, password) {
  if (!/^\S+@\S+$/.test(email) || password.length < 4) return 'Invalid e-mail or password.';
  sessionStorage.setItem(KEY, email);
  return null;
}

export function currentUser() {
  return sessionStorage.getItem(KEY);
}

export function signOut() {
  sessionStorage.removeItem(KEY);
}
