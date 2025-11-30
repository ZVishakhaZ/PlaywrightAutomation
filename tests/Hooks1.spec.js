import {test,expect} from '@playwright/test';

 test.beforeEach(async ({browser}) => {
    await page.goto("https://www.demoblaze.com/");
 }

    //await page.goto("https://www.demoblaze.com/");
    //Login
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("//button[normalize-space()='Log in']").click();
    // await page.waitForTimeout(3000); // Just to observe the logged in user, can be removed later

    //Home Page

    const product= await page.$$('.hrefch')
    
    expect(product).toHaveLength(9);

    //Logout

    await page.locator('#logout2').click();



});

test('Add Product to cart Test', async ({page}) => {

    //Login
     await page.locator('#login2').click();
     //await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("//button[normalize-space()='Log in']").click();

    //Add to Product to cart

    await page.locator("//a[normalize-space()='Samsung galaxy s6']").click();

    await page.locator("//a[normalize-space()='Add to cart']").click();

    page.on('dialog', dialog => {

        expect(dialog.message()).toContain('Product added');
        dialog.accept();
    });

    await page.waitForTimeout(3000); // Just to observe the alert, can be removed later

    //Logout
     await page.locator('#logout2').click();


})