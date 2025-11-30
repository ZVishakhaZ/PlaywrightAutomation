const { test, expect } = require('@playwright/test');

test('Handle Checkbox', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const sunday = page.locator('#sunday'); // simpler selector
  const monday = page.locator('#monday');

  // wait until visible (optional but helpful)
  await expect(sunday).toBeVisible();

  // perform the action and await it
  await sunday.check();

  // assert using Playwright matcher (auto-waits)
  await expect(sunday).toBeChecked();

  // alternative (if you prefer boolean check)
  const isChecked = await sunday.isChecked();
  expect(isChecked).toBeTruthy();

  await expect(monday).not.toBeChecked();
  const mondayChecked = await monday.isChecked();
  expect(mondayChecked).toBeFalsy();

  const checkboxes = [
    '#sunday',
    '#monday',
    '#tuesday',
    '#wednesday',
    '#thursday',
    '#friday',
    '#saturday',
  ];

  for (const sel of checkboxes) {
    await page.locator(sel).check();
  }

  for (const sel of checkboxes) {

    if(await page.locator(sel).isChecked()!==true)
    await page.locator(sel).uncheck();
  }

});