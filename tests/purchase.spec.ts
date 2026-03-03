import { test, expect } from '../fixtures/pagesFixture';

import { users } from '../data/credentials';

const user = users.standard.username;
const pass = users.standard.password;

test.describe('Purchase flow', () => {
  test('log in, search & buy, then logout', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // open app and perform login
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(user, pass);

    // look for a specific product and add to cart
    const productName = 'Sauce Labs Backpack';
    await productsPage.addItemByName(productName);

    // verify cart badge updated
    const badge = await productsPage.getCartBadge();
    await expect(badge).toHaveText('1');

    // go to cart and validate the item
    await productsPage.goToCart();
    const cartItems = await cartPage.getCartItems();
    await expect(cartItems).toHaveCount(1);

    // complete the checkout process
    await cartPage.checkout();
    await checkoutPage.fillInfo('Pepe', 'Pecas', '12345');
    await checkoutPage.finish();
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');

    // go back to the inventory list
    await checkoutPage.backToProducts();
    await expect(page).toHaveURL(/inventory\.html$/);

    // open burger menu and log out
    await productsPage.openBurgerMenu();
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // confirm we are at the base url
    const baseUrl = new URL(page.url()).origin + '/';
    expect(baseUrl).toBe('https://www.saucedemo.com/');
  });

  test('buy two items, verify success and log out', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // login
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(user, pass);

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
    await checkoutPage.fillInfo('Pepe', 'Pecas', '12345');
    await checkoutPage.finish();
    await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');

    // return to products
    await checkoutPage.backToProducts();
    await expect(page).toHaveURL(/inventory\.html$/);

    // open burger menu and log out
    await productsPage.openBurgerMenu();
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // confirm we are at the base url
    const baseUrl = new URL(page.url()).origin + '/';
    expect(baseUrl).toBe('https://www.saucedemo.com/');
  });

  test('add two items, remove one, verify cart and log out', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    // login
    await loginPage.navigate('https://www.saucedemo.com/');
    await loginPage.login(user, pass);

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
    // remove one item from cart using fixed locator
    await cartPage.removeItem();

    // Verify only one item remains
    const remainingItems = await cartPage.getCartItems();
    await expect(remainingItems).toHaveCount(1);

    // open burger menu and log out
    await productsPage.openBurgerMenu();
    await productsPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // confirm we are at the base url
    const baseUrl = new URL(page.url()).origin + '/';
    expect(baseUrl).toBe('https://www.saucedemo.com/');
    }
  );

});
