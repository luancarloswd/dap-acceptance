import { test, expect, type Page } from '@playwright/test';
import { mkdirSync } from 'fs';

const STAGING_URL = process.env.BASE_URL ?? 'https://luancarloswd.github.io/dap-acceptance/';
const STAGING_USER = process.env.STAGING_USER ?? 'qa@example.com';
const STAGING_PASSWORD = process.env.STAGING_PASSWORD;
if (!STAGING_PASSWORD) {
  throw new Error('STAGING_PASSWORD env var is required for AC-1 E2E tests');
}

// TODO: extract shared login helper to tests/e2e/helpers/auth.ts
async function signIn(page: Page, user: string, password: string): Promise<void> {
  await page.goto(new URL('sign-in.html', STAGING_URL).href);
  await page.getByTestId('email-input').fill(user);
  await page.getByTestId('password-input').fill(password);
  await page.getByTestId('sign-in-button').click();

  try {
    await page.waitForURL(/invoices\.html$/, { timeout: 10_000 });
  } catch (err) {
    const errorLocator = page.getByTestId('sign-in-error');
    const errorText = (await errorLocator.isVisible().catch(() => false))
      ? ((await errorLocator.textContent()) ?? '').trim()
      : '';
    throw new Error(
      `Sign-in did not reach invoices.html${errorText ? ` (sign-in-error: ${errorText})` : ''}`,
      { cause: err },
    );
  }
}

test.describe('AC-1: Status filter on the invoices page', () => {
  test.beforeAll(() => {
    mkdirSync('screenshots', { recursive: true });
  });

  test.beforeEach(async ({ page }) => {
    await signIn(page, STAGING_USER, STAGING_PASSWORD);
    await expect(page.getByTestId('invoice-table').getByTestId('invoice-row')).toHaveCount(3);
  });

  test('User loads invoices.html after signing in → all 3 invoices are rendered in [data-testid="invoice-table"], and [data-testid="status-filter-all"] has aria-pressed="true".', async ({
    page,
  }) => {
    const rows = page.getByTestId('invoice-table').getByTestId('invoice-row');
    await expect(rows).toHaveCount(3);
    await expect(page.getByTestId('status-filter-all')).toHaveAttribute('aria-pressed', 'true');

    await page.screenshot({ path: 'screenshots/AC-1-ac-1.png', fullPage: true });
  });

  test('User clicks [data-testid="status-filter-open"] → only 1 row is shown with [data-testid="invoice-status"] equal to "open", and [data-testid="status-filter-open"] has aria-pressed="true" while the other filter buttons have aria-pressed="false".', async ({
    page,
  }) => {
    const allBtn = page.getByTestId('status-filter-all');
    const openBtn = page.getByTestId('status-filter-open');
    const paidBtn = page.getByTestId('status-filter-paid');
    const overdueBtn = page.getByTestId('status-filter-overdue');
    const rows = page.getByTestId('invoice-table').getByTestId('invoice-row');

    await openBtn.click();

    await expect(rows).toHaveCount(1);
    await expect(rows.getByTestId('invoice-status')).toHaveText('open');
    await expect(openBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(allBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(paidBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(overdueBtn).toHaveAttribute('aria-pressed', 'false');

    await page.screenshot({ path: 'screenshots/AC-1-ac-2.png', fullPage: true });
  });

  test('User clicks [data-testid="status-filter-paid"] → only 1 row is shown with [data-testid="invoice-status"] equal to "paid".', async ({
    page,
  }) => {
    const paidBtn = page.getByTestId('status-filter-paid');
    const rows = page.getByTestId('invoice-table').getByTestId('invoice-row');

    await paidBtn.click();

    await expect(rows).toHaveCount(1);
    await expect(rows.getByTestId('invoice-status')).toHaveText('paid');
    await expect(paidBtn).toHaveAttribute('aria-pressed', 'true');

    await page.screenshot({ path: 'screenshots/AC-1-ac-3.png', fullPage: true });
  });

  test('User clicks [data-testid="status-filter-overdue"] → only 1 row is shown with [data-testid="invoice-status"] equal to "overdue".', async ({
    page,
  }) => {
    const overdueBtn = page.getByTestId('status-filter-overdue');
    const rows = page.getByTestId('invoice-table').getByTestId('invoice-row');

    await overdueBtn.click();

    await expect(rows).toHaveCount(1);
    await expect(rows.getByTestId('invoice-status')).toHaveText('overdue');
    await expect(overdueBtn).toHaveAttribute('aria-pressed', 'true');

    await page.screenshot({ path: 'screenshots/AC-1-ac-4.png', fullPage: true });
  });

  test('User clicks [data-testid="status-filter-all"] after filtering → all 3 invoice rows are displayed again.', async ({
    page,
  }) => {
    const allBtn = page.getByTestId('status-filter-all');
    const openBtn = page.getByTestId('status-filter-open');
    const rows = page.getByTestId('invoice-table').getByTestId('invoice-row');

    await openBtn.click();
    await expect(rows).toHaveCount(1);

    await allBtn.click();
    await expect(rows).toHaveCount(3);
    await expect(allBtn).toHaveAttribute('aria-pressed', 'true');

    await page.screenshot({ path: 'screenshots/AC-1-ac-5.png', fullPage: true });
  });
});
