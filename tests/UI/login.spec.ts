import { test, expect } from '@playwright/test';

test('Verify if FD is able to login into site', async ({ page }) => {
  await page.goto('http://phoenix.techwithjatin.com/sign-in');

  await page.getByRole('textbox', { name: 'username' }).clear();
  await page.getByRole('textbox', { name: 'username' }).fill('iamfd');
  await page.getByRole('textbox', { name: 'password' }).fill('password');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Expect the URL to contain the dashboard path.
  await expect(page).toHaveURL(/\/frontdesk\/dashboard/);
});

