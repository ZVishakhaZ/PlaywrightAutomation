const { test, expect } = require('@playwright/test');

test('Handle Inner Frames', async ({ page }) => {
  await page.goto('https://ui.vision/demo/webtest/frames/');

  // Use frameLocator with the iframe selector, then chain locator for the input
  const inputbox = page.frameLocator('iframe[src="https://ui.vision/demo/webtest/frames/frame_3.html"]').locator("//input[@name='mytext3']");

  await inputbox.fill('Welcome to Frame3');
  await page.waitForTimeout(5000);
});