import { test, expect } from '@playwright/test';
import jsonUtils = require('../src/utils/read_json_util');
const users = jsonUtils.getJsonData('src/data/users.json');

for (const user of users) {
  test(`Verify if the ${user.role} user is able to login into the site`, async ({ page }) => {
    await page.goto('http://phoenix.techwithjatin.com/sign-in');
    await page.getByRole('textbox', { name: 'Username' }).clear();
    await page.getByRole('textbox', { name: 'Username' }).fill(user.username);
    await page.getByRole('textbox', { name: 'Password' }).fill('password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page).toHaveURL(new RegExp(user.url));
  });
}


