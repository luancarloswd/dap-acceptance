import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterByStatus, formatAmount, totalOpen } from '../src/invoices.js';

const invoices = JSON.parse(readFileSync(new URL('../data/invoices.json', import.meta.url), 'utf8'));

test('formats cents as euros', () => {
  assert.equal(formatAmount(12500), '€125.00');
});

test('the open total leaves paid invoices out', () => {
  assert.equal(totalOpen(invoices), 57900);
});

test('filterByStatus returns all invoices when status is "all" or falsy', () => {
  assert.deepEqual(filterByStatus(invoices, 'all'), invoices);
  assert.deepEqual(filterByStatus(invoices, undefined), invoices);
  assert.deepEqual(filterByStatus(invoices, ''), invoices);
  assert.deepEqual(filterByStatus(invoices, null), invoices);
});

test('filterByStatus filters invoices by matching status', () => {
  const open = filterByStatus(invoices, 'open');
  assert.equal(open.length, 1);
  assert.equal(open[0].status, 'open');

  const paid = filterByStatus(invoices, 'paid');
  assert.equal(paid.length, 1);
  assert.equal(paid[0].status, 'paid');

  const overdue = filterByStatus(invoices, 'overdue');
  assert.equal(overdue.length, 1);
  assert.equal(overdue[0].status, 'overdue');
});

test('filterByStatus returns empty array when no invoices match status', () => {
  assert.deepEqual(filterByStatus(invoices, 'cancelled'), []);
});
