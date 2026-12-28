import { test, expect } from '@playwright/test';

test('LinkedIn opens in a new tab', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const loginLogo = page.locator('.login_logo');
  await expect(loginLogo).toBeVisible();

  const username = page.locator('#user-name');
  await username.fill('standard_user');

  const password = page.locator('#password');
  await password.fill('secret_sauce');

  const loginButton = page.locator('#login-button');
  await loginButton.click();

  const linkedinLink = page.locator('[data-test="social-linkedin"]');

  const pagePromise = page.waitForEvent('popup');
  await linkedinLink.click();

  const newPage = await pagePromise;

  await expect(newPage).toHaveURL(/^https:\/\/(?:[\w-]+\.)*linkedin\.com\//);
});
