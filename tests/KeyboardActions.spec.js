const {test, expect} = require('@playwright/test');

test('Keyboard Actions', async ({page}) => {

    await page.goto('https://gotranscript.com/text-compare');

    // await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill('Hello World');
   
    await page.keyboard.type("name=''text1",'Hello World from Playwright');
    
    await page.waitForTimeout(6000);

    await page.keyboard.press('Control+A');

    await page.keyboard.press('Control+C');

    await page.keyboard.press('Tab');

    await page.keyboard.press('Control+V');

    await page.waitForTimeout(5000); // Just to observe the filled date, can be removed later




})