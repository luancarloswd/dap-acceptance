import { signIn } from './session.js';

document.querySelector('[data-testid="sign-in-form"]').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('[data-testid="email-input"]').value.trim();
  const password = document.querySelector('[data-testid="password-input"]').value;
  const error = signIn(email, password);
  const box = document.querySelector('[data-testid="sign-in-error"]');
  box.textContent = error ?? '';
  box.hidden = error === null;
  if (error === null) location.href = 'invoices.html';
});
