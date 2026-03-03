import { test, expect } from '../fixtures/pagesFixture';

import { users } from '../data/credentials';

const glitchUser = users.glitched.username;
const glitchPass = users.glitched.password;

test.describe('Performance with glitch user', () => {
  test('Log in with glitch user and verify performance', async ({
    loginPage,
    productsPage,
    checkoutPage,
    page,
  }) => {
    //Only test navigation from login page to products page
    // login
    await loginPage.navigate('https://www.saucedemo.com/');
    const startTime = performance.now(); //Sets a start timer
    await loginPage.login(glitchUser, glitchPass); //Logs in with the glitched user (Has a 5 second timer)
    
    const duration = (performance.now() - startTime) / 1000; //Checks current test time and compares it with the start time, transformed in seconds

    expect(duration, 'Page navigation was too slow').toBeLessThan(4); //Duration test should be less than number, if greater, sends message


  });
});
