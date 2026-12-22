<<<<<<< HEAD
const { test, expect } = require('@playwright/test');

test("My First Playwright Test", async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page).toHaveTitle(/Google/);

=======
const{test,expect}= require('@playwright/test');

test("My First Playwright Test", async({page}) => {

    await page.geto('https://www.google.com')

    await expect(page).toHaveTitle(/Google/);

    console.log('Google opened successfully');
>>>>>>> 4086429fde8ebb176b1010d1805d36eb1e974246
});