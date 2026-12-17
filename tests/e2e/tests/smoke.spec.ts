import { test, expect } from '@playwright/test';

test('signs in and sees the invoices', async ({ page }) => {
  const user = process.env.STAGING_USER ?? 'qa@example.com';
  const password = process.env.STAGING_PASSWORD;
  test.skip(!password, 'STAGING_PASSWORD is not set');
  await page.goto('sign-in.html');
  await page.getByTestId('email-input').fill(user);
  await page.getByTestId('password-input').fill(password!);
  await page.getByTestId('sign-in-button').click();
  await expect(page.getByTestId('invoice-row')).toHaveCount(3);
  await expect(page.getByTestId('user-name')).toHaveText(user);
});
