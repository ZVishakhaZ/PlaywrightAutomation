const {test, expect} = require('@playwright/test');

test('handle inputbox', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await expect(await page.locator("//input[@id='name']")).toBeVisible();

    await expect(await page.locator("//input[@id='name']")).toBeEmpty();

    await expect(await page.locator("//input[@id='name']")).toBeEditable();

    await expect(await page.locator("//input[@id='name']")).toBeEnabled();

    const fistname = await page.locator("//input[@id='name']");

    await fistname.fill('Vishakha');

    await page.waitForTimeout(5000);


});