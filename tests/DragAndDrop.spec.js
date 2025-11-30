const {test, expect} = require('@playwright/test');

test('DragAndDrop', async ({page}) => {

    await page.goto('https://codepen.io/EpsilonDeltaCriterion/pen/jLoPgE');

    const rome = await page.frameLocator('#result').locator("/div[@id='box105']");

    const italy = await page.locator("/div[@id='box106']");

    await rome.hover();

    await page.mouse.down();

    await italy.hover();

    await page.mouse.up();

    // await rome.dragTo(italy);

    // await page.waitForTimeout(5000); // Just to observe the filled date, can be removed later



})