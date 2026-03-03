import { test, expect } from '../fixtures/pagesFixture';

import { users } from '../data/credentials';

const validUser = users.standard.username;
const validPass = users.standard.password;
const invalidPass = 'wrong';

test.describe('Login tests', () => {
  test('successful login', async ({ loginPage, productsPage }) => {
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(validUser, validPass);
    await expect(productsPage.inventoryItems).toHaveCount(6);
  });

  test('login error message', async ({ loginPage }) => {
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(validUser, invalidPass);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(/Username and password do not match/i);
  });
});
