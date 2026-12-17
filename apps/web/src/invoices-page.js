import { currentUser, signOut } from './session.js';
import { filterByStatus, formatAmount, totalOpen } from './invoices.js';

const user = currentUser();
if (!user) location.replace('sign-in.html');

document.querySelector('[data-testid="user-name"]').textContent = user ?? '';
document.querySelector('[data-testid="sign-out"]').addEventListener('click', () => {
  signOut();
  location.href = 'sign-in.html';
});

const tbody = document.querySelector('[data-testid="invoice-table"] tbody');

function renderRows(list) {
  const rows = list.map((i) => `<tr data-testid="invoice-row"><td>${i.id}</td><td>${i.customer}</td><td>${formatAmount(i.amountCents)}</td><td data-testid="invoice-status">${i.status}</td><td>${i.dueDate}</td></tr>`);
  tbody.innerHTML = rows.join('');
}

const invoices = await (await fetch('data/invoices.json')).json();
renderRows(invoices);
document.querySelector('[data-testid="open-total"]').textContent = formatAmount(totalOpen(invoices));

const filterButtons = [...document.querySelectorAll('[data-testid="status-filter"] button[data-status]')];
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const btn of filterButtons) {
      btn.setAttribute('aria-pressed', String(btn === button));
    }
    renderRows(filterByStatus(invoices, button.dataset.status));
  });
}
