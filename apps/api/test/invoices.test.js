import test from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/app.js';

test('lists every invoice', async () => {
  const res = await buildApp().inject({ method: 'GET', url: '/invoices' });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().length, 3);
});

test('filters by status and refuses an unknown one', async () => {
  const app = buildApp();
  const open = await app.inject({ method: 'GET', url: '/invoices?status=open' });
  assert.deepEqual(open.json().map((i) => i.id), ['INV-002']);
  const bad = await app.inject({ method: 'GET', url: '/invoices?status=lost' });
  assert.equal(bad.statusCode, 400);
});
