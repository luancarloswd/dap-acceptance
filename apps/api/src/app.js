import Fastify from 'fastify';
import { STATUSES, listInvoices } from './invoices.js';

export function buildApp() {
  const app = Fastify();
  app.get('/health', async () => ({ status: 'ok' }));
  app.get('/invoices', {
    schema: { querystring: { type: 'object', properties: { status: { type: 'string', enum: STATUSES } }, additionalProperties: false } },
  }, async (req) => listInvoices(req.query.status));
  return app;
}
