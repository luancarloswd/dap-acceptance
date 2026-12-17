---
ticketId: AC-1
classification: feature
targetRepos: [dap-acceptance]
targetPackages: [web, e2e]
estimatedComplexity: low
status: approved
schemaVersion: "2.1"
createdAt: 2026-12-17
---

# Status filter on the invoices page

**Type:** feature
**Complexity:** low

## Summary
Add a client-side status filter bar (All, Open, Paid, Overdue) to the static invoices page with a dedicated data-testid on each option, backed by a pure filtering helper and unit/E2E tests.

## Background
As a user viewing the invoices list on apps/web/invoices.html, I want to filter invoices by status (all, open, paid, overdue) so I can quickly focus on unpaid, settled, or overdue invoices without manually scanning the full table. The Fastify API (apps/api/src/app.js) already supports GET /invoices?status=<status>, while the static web app reads apps/web/data/invoices.json directly and currently renders all rows with no filtering controls.

## Requirements
1. Render a status filter control group on apps/web/invoices.html above the invoice table with four options: All, Open, Paid, and Overdue.
2. Assign a deterministic data-testid attribute to the filter container (status-filter) and to each filter option button: status-filter-all, status-filter-open, status-filter-paid, and status-filter-overdue.
3. Default to the All option on initial page load so all invoices from apps/web/data/invoices.json are shown and existing smoke tests remain unaffected.
4. Clicking any status option filters the visible rows in [data-testid="invoice-table"] tbody to only invoices matching that status (or all invoices for All) and updates aria-pressed on the buttons to reflect the active filter.
5. Expose a pure filterByStatus(invoices, status) helper in apps/web/src/invoices.js so filtering logic is unit-testable with node --test.

## Technical Approach
1. apps/web/src/invoices.js: Add and export filterByStatus(invoices, status) which returns invoices unchanged when status is 'all' or falsy, and otherwise returns invoices.filter((i) => i.status === status). 2. apps/web/invoices.html: Add a <div role="group" aria-label="Filter by status" data-testid="status-filter"> above [data-testid="invoice-table"] containing four <button type="button"> elements with data-status and data-testid attributes: status-filter-all (aria-pressed="true", label "All"), status-filter-open (aria-pressed="false", label "Open"), status-filter-paid (aria-pressed="false", label "Paid"), and status-filter-overdue (aria-pressed="false", label "Overdue"). 3. apps/web/src/invoices-page.js: Import filterByStatus from ./invoices.js, extract a renderRows(list) helper that populates [data-testid="invoice-table"] tbody preserving data-testid="invoice-row" and data-testid="invoice-status", call renderRows(invoices) on load, and attach click listeners to each filter button in [data-testid="status-filter"] to update aria-pressed states and re-render filtered rows. Keep [data-testid="open-total"] displaying totalOpen(invoices) across all loaded invoices. 4. apps/web/style.css: Style [data-testid="status-filter"] as a horizontal button group and highlight the active button using [aria-pressed="true"]. 5. No changes are needed in apps/api because apps/api/src/app.js already exposes GET /invoices?status=open|paid|overdue.

## Affected Files
- apps/web/invoices.html
- apps/web/src/invoices.js
- apps/web/src/invoices-page.js
- apps/web/style.css
- apps/web/test/invoices.test.js
- tests/e2e/tests/invoice-filter.spec.ts

## Testing Strategy
Unit tests: Extend apps/web/test/invoices.test.js (run via `npm test --workspace apps/web`) to test filterByStatus with 'all', undefined, 'open', 'paid', and 'overdue' against apps/web/data/invoices.json. Run `npm test` at the root to confirm apps/api tests also remain green. E2E tests: Add tests/e2e/tests/invoice-filter.spec.ts using Playwright (following the sign-in pattern in tests/e2e/tests/smoke.spec.ts) to sign in, verify initial count of 3 invoice rows with status-filter-all active, click status-filter-open, status-filter-paid, status-filter-overdue, and status-filter-all in sequence, and assert exact row counts, [data-testid="invoice-status"] text, and aria-pressed state on each button.

## Acceptance Criteria
1. User loads invoices.html after signing in → all 3 invoices are rendered in [data-testid="invoice-table"], and [data-testid="status-filter-all"] has aria-pressed="true".
2. User clicks [data-testid="status-filter-open"] → only 1 row is shown with [data-testid="invoice-status"] equal to "open", and [data-testid="status-filter-open"] has aria-pressed="true" while the other filter buttons have aria-pressed="false".
3. User clicks [data-testid="status-filter-paid"] → only 1 row is shown with [data-testid="invoice-status"] equal to "paid".
4. User clicks [data-testid="status-filter-overdue"] → only 1 row is shown with [data-testid="invoice-status"] equal to "overdue".
5. User clicks [data-testid="status-filter-all"] after filtering → all 3 invoice rows are displayed again.

## Assumptions
- Implemented the filter as a group of <button> elements rather than a <select> dropdown so each option is directly clickable by its own data-testid in Playwright tests.
- Kept visible UI labels in English ("All", "Open", "Paid", "Overdue") to match the existing language of apps/web/invoices.html and the status values in apps/web/data/invoices.json.
- Kept [data-testid="open-total"] showing the total unpaid amount across all loaded invoices regardless of the selected status filter.
- Left apps/api unchanged because GET /invoices?status=<status> is already implemented in apps/api/src/app.js and the static site does not call the API.