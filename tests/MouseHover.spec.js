const {test, expect} = require('@playwright/test');

test('Mouse Hover', async ({page}) => { 
    
    page.goto('https://demo.opencart.com/');

    // await page.waitForLoadState('networkidle');
    await page.waitForTimeout(30000);
    const desktop= await page.locator("//a[normalize-space()='Desktops']");

    const macbook= await page.locator("//a[normalize-space()='Mac (1)']");

    await desktop.hover();
    await macbook.click();

    await page.waitForTimeout(5000); // Just to observe the filled date, can be removed laters




})