const {test, expect} = require('@playwright/test');

test('Test1', async ({page})=>{

    await page.goto("https://www.demoblaze.com/");
    await expect(page).toHaveTitle('STORE');

})
test('Test2', async ({page})=>{

    await page.goto("https://www.amazon.com/");
    await page.waitForTimeout(5000);
    await expect(page).toHaveTitle('Amazon.com. Spend less. Smile more.');

})
test('Test3', async ({page})=>{

    await page.goto("https://demo.nopcommerce.com/");
    await expect(page).toHaveTitle('nopCommerce demo store. Home page title');

})