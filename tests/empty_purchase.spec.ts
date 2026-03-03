import { test, expect } from '../fixtures/pagesFixture';

import { users } from '../data/credentials';

const user = users.standard.username;
const pass = users.standard.password;

test.describe('Purchase flow, no data', () => {
  
  test('buy two items, do not provide data, verify error', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
  }) => {
    // login
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(user, pass);

    // open and close burger menu
    await productsPage.openBurgerMenu();
    await productsPage.closeBurgerMenu();


    // add two distinct items by index
    await productsPage.addItemToCart(0);
    await productsPage.addItemToCart(1);

    // badge should show 2
    const badge2 = await productsPage.getCartBadge();
    await expect(badge2).toHaveText('2');

    // verify two items in cart
    await productsPage.goToCart();
    const items = await cartPage.getCartItems();
    await expect(items).toHaveCount(2);

    // perform checkout
    await cartPage.checkout();
    await checkoutPage.fillInfo('', '', ''); // Attempt empty data. Uses the method because it includes the action of sending the data by pressing the button
    await expect(checkoutPage.errorHeader).toContainText('Error: ');

  });
});
