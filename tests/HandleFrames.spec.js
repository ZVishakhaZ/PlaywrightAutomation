const { test, expect } = require('@playwright/test');

test('frames', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  const allframes = await page.frames();
  console.log('Total frames are:', allframes.length);

  // Remove trailing space in frame URL
//   const frame1 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' });

//   if (!frame1) {
//     throw new Error('Frame 1 not found!');
//   }

//   await frame1.fill("//input[@name='mytext1']", 'Welcome to Frame1');

await page.frameLocator("frame[src='frame_1.html']").locator("//input[@name='mytext1']").fill('Welcome to Frame1');
});