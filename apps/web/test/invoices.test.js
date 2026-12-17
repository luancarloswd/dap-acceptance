import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatAmount, totalOpen } from '../src/invoices.js';

const invoices = JSON.parse(readFileSync(new URL('../data/invoices.json', import.meta.url), 'utf8'));

test('formats cents as euros', () => {
  assert.equal(formatAmount(12500), '€125.00');
});

test('the open total leaves paid invoices out', () => {
  assert.equal(totalOpen(invoices), 57900);
});
