import { currentUser, signOut } from './session.js';
import { formatAmount, totalOpen } from './invoices.js';

const user = currentUser();
if (!user) location.replace('sign-in.html');

document.querySelector('[data-testid="user-name"]').textContent = user ?? '';
document.querySelector('[data-testid="sign-out"]').addEventListener('click', () => {
  signOut();
  location.href = 'sign-in.html';
});

const invoices = await (await fetch('data/invoices.json')).json();
const rows = invoices.map((i) => `<tr data-testid="invoice-row"><td>${i.id}</td><td>${i.customer}</td><td>${formatAmount(i.amountCents)}</td><td data-testid="invoice-status">${i.status}</td><td>${i.dueDate}</td></tr>`);
document.querySelector('[data-testid="invoice-table"] tbody').innerHTML = rows.join('');
document.querySelector('[data-testid="open-total"]').textContent = formatAmount(totalOpen(invoices));
