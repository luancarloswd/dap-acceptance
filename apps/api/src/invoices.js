/** In-memory invoices: the API is a sample for the pipeline, it has no database. */
export const INVOICES = [
  { id: 'INV-001', customer: 'Lisbon Bakery', amountCents: 12500, status: 'paid', dueDate: '2026-12-01' },
  { id: 'INV-002', customer: 'Porto Bikes', amountCents: 48000, status: 'open', dueDate: '2026-12-20' },
  { id: 'INV-003', customer: 'Faro Surf School', amountCents: 9900, status: 'overdue', dueDate: '2026-11-15' },
];

export const STATUSES = ['paid', 'open', 'overdue'];

export function listInvoices(status) {
  return status ? INVOICES.filter((i) => i.status === status) : INVOICES;
}
