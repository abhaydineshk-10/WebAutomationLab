<<<<<<< HEAD
const {test,expect}=require('@playwright/test');
test('Login Automation',async({page})=>{

    await page.goto('http:/the-internet.herokuapp.com/login')
    console.log('Login page opened');

    await page.locator('#username').fill('tomsmith');
    console.log('Username entered');

    await page.locator('#password').fill('SuperSecretPassword!');
    console.log('Password entered');

    await page.locator('button[type="submit"]').click();
    console.log('Login button clicked');

    await expect(page.locator('#flash'))
     .toContainText('You logged into a secure area!');
    console.log('Successfully message verified')

    await expect(page.locator('a[href="/logout"]')).toBeVisible();
    console.log('Logout Button verified');
    console.log('Login Automated completed Succesfully!');
    console.log("Login button is visble")

    await page.waitForTimeout(10000);

});
=======
const {test,expect}=require('@playwright/test');
test('Login Automation',async({page})=>{

    await page.goto('http:/the-internet.herokuapp.com/login')
    console.log('Login page opened');

    await page.locator('#username').fill('tomsmith');
    console.log('Username entered');

    await page.locator('#password').fill('SuperSecretPassword!');
    console.log('Password entered');

    await page.locator('button[type="submit"]').click();
    console.log('Login button clicked');

    await expect(page.locator('#flash'))
     .toContainText('You logged into a secure area!');
    console.log('Successfully message verified')

    await expect(page.locator('a[href="/logout"]')).toBeVisible();
    console.log('Logout Button verified');
    console.log('Login Automated completed Succesfully!');
    console.log("Login button is visble")

    await page.waitForTimeout(10000);

});
>>>>>>> 4086429fde8ebb176b1010d1805d36eb1e974246
