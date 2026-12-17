import { test, expect } from '@playwright/test';

test('filters invoices by status', async ({ page }) => {
  const user = process.env.STAGING_USER ?? 'qa@example.com';
  const password = process.env.STAGING_PASSWORD;
  test.skip(!password, 'STAGING_PASSWORD is not set');

  await page.goto('sign-in.html');
  await page.getByTestId('email-input').fill(user);
  await page.getByTestId('password-input').fill(password!);
  await page.getByTestId('sign-in-button').click();

  const allBtn = page.getByTestId('status-filter-all');
  const openBtn = page.getByTestId('status-filter-open');
  const paidBtn = page.getByTestId('status-filter-paid');
  const overdueBtn = page.getByTestId('status-filter-overdue');

  await expect(page.getByTestId('invoice-row')).toHaveCount(3);
  await expect(allBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(openBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(paidBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(overdueBtn).toHaveAttribute('aria-pressed', 'false');

  await openBtn.click();
  await expect(page.getByTestId('invoice-row')).toHaveCount(1);
  await expect(page.getByTestId('invoice-status')).toHaveText('open');
  await expect(openBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(allBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(paidBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(overdueBtn).toHaveAttribute('aria-pressed', 'false');

  await paidBtn.click();
  await expect(page.getByTestId('invoice-row')).toHaveCount(1);
  await expect(page.getByTestId('invoice-status')).toHaveText('paid');
  await expect(paidBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(allBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(openBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(overdueBtn).toHaveAttribute('aria-pressed', 'false');

  await overdueBtn.click();
  await expect(page.getByTestId('invoice-row')).toHaveCount(1);
  await expect(page.getByTestId('invoice-status')).toHaveText('overdue');
  await expect(overdueBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(allBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(openBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(paidBtn).toHaveAttribute('aria-pressed', 'false');

  await allBtn.click();
  await expect(page.getByTestId('invoice-row')).toHaveCount(3);
  await expect(allBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(openBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(paidBtn).toHaveAttribute('aria-pressed', 'false');
  await expect(overdueBtn).toHaveAttribute('aria-pressed', 'false');
});
