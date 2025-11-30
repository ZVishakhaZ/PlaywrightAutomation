const {test, expect} = require('@playwright/test');

test('Single File', async ({page}) => {


    await page.goto("https://www.ilovepdf.com/pdf_to_word");

    await page.waitForSelector("//a[@id='pickfiles']");

    await page.locator("//a[@id='pickfiles']").click;

    //
    await page.locator("//input[@type='file']").setInputFiles('tests/UploadFiles/BhagwatGita 1.pdf', 's1.pdf');

    await page.waitForTimeout(5000); // Just to observe the filled date, can be removed later



    // await page.waitForTimeout(5000);

    // //upload file

    // await page.locator('#file-upload').setInputFiles('tests\UploadFiles\BhagwatGita 1.pdf').click;

    //await page.waitForTimeout(5000); // Just to observe the filled date, can be removed later





})