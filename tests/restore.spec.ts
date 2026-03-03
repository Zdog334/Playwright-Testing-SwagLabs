import { test, expect } from '../fixtures/pagesFixture';

import { users } from '../data/credentials';

const user = users.standard.username;
const pass = users.standard.password;

test.describe('Purchase flow, no data', () => {
  
  test('restore page', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    // login
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(user, pass);

    // add one distinct items by index
    await productsPage.addItemToCart(0);

    // badge should show 2
    const badge = await productsPage.getCartBadge();
    await expect(badge).toHaveText('1');

    // verify 1 items in cart
    await productsPage.goToCart();
    const items = await cartPage.getCartItems();
    await expect(items).toHaveCount(1);

    // open burger menu, restore and close
    await productsPage.openBurgerMenu();
    await productsPage.restorePage();
    await productsPage.closeBurgerMenu();

    // Verify no items in cart (badge removed)
    await expect(badge).toBeHidden();

  });
});
