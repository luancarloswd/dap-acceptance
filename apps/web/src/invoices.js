/** Pure helpers of the invoices page (tested with node --test). */
export function formatAmount(cents) {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

export function totalOpen(invoices) {
  return invoices.filter((i) => i.status !== 'paid').reduce((sum, i) => sum + i.amountCents, 0);
}

export function filterByStatus(invoices, status) {
  if (!status || status === 'all') return invoices;
  return invoices.filter((i) => i.status === status);
}
