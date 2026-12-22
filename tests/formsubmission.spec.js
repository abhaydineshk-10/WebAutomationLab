const {test,expect}=require('@playwright/test');
test('Form Submission Automation',async({page})=>{

    await page.goto('http://demoqa.com/automation-practice-form')
    console.log('Step 1: Practice form opened');

    await page.locator('#firstname').fill('Abhay');
    console.log('Step 2: First Name entered');

    await page.locator('#lastname').fill('K');
    console.log('Step 3: Last Name entered');

    await page.locator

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
