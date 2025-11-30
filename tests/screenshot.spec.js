const {test, expect} = require('@playwright/test');

test('Page Screenshot', async ({page}) => {
  await page.goto('https://www.amazon.com/gp/video/storefront');

  await page.screenshot({path:'tests\Screeshots/'+ 'HomePage.png'});
});


test ('Full Page Screenshot', async ({page}) => {
  await page.goto('https://www.amazon.com/gp/video/storefront');

  await page.screenshot({path:'tests\Screeshots/'+ Date.now()+ 'HomePageFull.png', fullPage:true});
});


test.only('Element Screenshot', async ({page}) => {
 await page.goto('https://www.amazon.com/gp/video/storefront');
 await page.locator("//a[normalize-space()='The Summer I Turned Pretty']").screenshot({path:'tests\Screeshots/'+ Date.now()+ 'Element.png'});

});






