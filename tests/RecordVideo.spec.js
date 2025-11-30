const {test, expect} = require('@playwright/test');

test('Record video', async ({page}) => {
//   test.only('Element Screenshot', async ({page}) => {
 await page.goto('https://www.amazon.com/gp/video/storefront');
 await page.locator("//a[normalize-space()='The Summer I Turned Pretty!']").screenshot({path:'tests\Screeshots/'+ Date.now()+ 'Element.png'});


});