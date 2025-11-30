const { test, expect } = require('@playwright/test');

test('Handle Multi Select Dropdown', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // select by value (ensure option values match)
  await page.selectOption('#colors', ['Red', 'Yellow', 'Green']);

  // use a locator for the options
  const options = page.locator('#colors option');
  await expect(options).toHaveCount(5);

  await page.waitForTimeout(5000);
});