
const { test, expect } = require('@playwright/test');

// TC01: Login with invalid username
test('Negative Test 1 - Invalid Username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('wrong_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('TC01 Passed: Invalid username rejected');
});


// TC02: Login with invalid password
test('Negative Test 2 - Invalid Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

    console.log('TC02 Passed: Invalid password rejected');
});


// TC03: Login with empty username and password
test('Negative Test 3 - Empty Credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');

    console.log('TC03 Passed: Empty credentials rejected');
});


// TC04: Login with empty password
test('Negative Test 4 - Empty Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Password is required');

    console.log('TC04 Passed: Empty password rejected');
});


// TC05: Login with locked-out user
test('Negative Test 5 - Locked Out User', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Sorry, this user has been locked out');

    console.log('TC05 Passed: Locked-out user rejected');
});


// TC06: Access inventory without login
test('Negative Test 6 - Access Inventory Without Login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page).toHaveURL(/saucedemo\.com\/$/);

    console.log('TC06 Passed: Unauthorized access prevented');
});


// TC07: Checkout with empty cart
test('Negative Test 7 - Checkout With Empty Cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(0);

    console.log('TC07 Passed: Empty cart verified');

    // Checkout can still be opened on SauceDemo.
    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    console.log('TC07 Passed: Empty cart checkout behavior verified');
});


// TC08: Checkout with empty first name
test('Negative Test 8 - Empty First Name', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#last-name').fill('Kumar');
    await page.locator('#postal-code').fill('575001');

    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('First Name is required');

    console.log('TC08 Passed: Empty first name rejected');
});


// TC09: Checkout with empty last name
test('Negative Test 9 - Empty Last Name', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Abhay');
    await page.locator('#postal-code').fill('575001');

    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Last Name is required');

    console.log('TC09 Passed: Empty last name rejected');
});


// TC10: Checkout with empty postal code
test('Negative Test 10 - Empty Postal Code', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Abhay');
    await page.locator('#last-name').fill('Kumar');

    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Postal Code is required');

    console.log('TC10 Passed: Empty postal code rejected');
});
