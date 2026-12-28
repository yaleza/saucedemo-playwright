import { test, expect } from '../fixtures/test.js';
import { standardUser } from '../data/testData.js';

test('valid credentials open the inventory', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.open();
  await loginPage.login(standardUser);
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(inventoryPage.title).toHaveText('Products');
});

const invalidCases = [
  {
    name: 'wrong password',
    credentials: { ...standardUser, password: 'incorrect' },
    error: 'Username and password do not match any user',
  },
  {
    name: 'locked user',
    credentials: { ...standardUser, username: 'locked_out_user' },
    error: 'Sorry, this user has been locked out.',
  },
];

for (const { name, credentials, error } of invalidCases) {
  test(`login is rejected for ${name}`, async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(credentials);
    await expect(loginPage.error).toContainText(error);
  });
}
