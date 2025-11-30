const {test,expect,chromium} = require('@playwright/test');
const { constants } = require('node:buffer');

test('Handling Page Windows', async ({page})=>{

    const browser = await chromium.launch();
    const context = await browser.newContext();
    // const page1 = await context.newPage();
   
    // const page2 = await context.newPage();

    const page3 = await context.newPage();

    // const allPages=context.pages();
    // console.log("Number of pages: "+ allPages.length);

    // await page1.goto('https://www.amazon.com/');

    // await expect(page1).toHaveTitle(/Amazon/);

    // await page2.goto('https://www.demoblaze.com/');

    // await expect(page2).toHaveTitle(/STORE/);

    await page3.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page3.waitForTimeout(10000);
    await expect(page3).toHaveTitle(/OrangeHRM/);

    const pagePromise= context.waitForEvent('page')
    await page3.locator("//a[normalize-space()='OrangeHRM, Inc']").click();
    //a[normalize-space()='OrangeHRM, Inc']

    const newPage= await pagePromise;
    await expect(newPage).toHaveTitle(/OrangeHRM HR Software | Free & Open Source HR Software | OrangeHRM/);

    await page3.waitForTimeout(5000);
    await newPage.waitForTimeout(5000);

    await browser.close();


    // const allPagesAfter=context.pages();
    // console.log("Number of pages after opening 2 pages: "+ allPagesAfter.length);




})