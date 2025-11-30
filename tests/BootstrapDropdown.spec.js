const { test, expect } = require('@playwright/test');

test('Handle Bootstrap Dropdown', async ({ page }) => {
  await page.goto('https://mdbootstrap.com/docs/standard/extended/multiselect/');

  // accept cookies if visible
  const acceptBtn = page.locator('#accept_cookies_btn');
  if (await acceptBtn.count() > 0) {
    await acceptBtn.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    if (await acceptBtn.isVisible()) {
      await acceptBtn.click();
    }
  }

  // open the multiselect
  const toggle = page.locator('#select-input-521556');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();

  // wait for options wrapper to appear (adjust selector if needed)
  const optionsWrapper = page.locator('.select-options-wrapper');
  await expect(optionsWrapper).toBeVisible({ timeout: 5000 });

  // count actual option elements inside the wrapper
  const options = optionsWrapper.locator('.select-option, li, .option'); // try common option selectors
  const count = await options.count();
  console.log('Number of options in the dropdown:', count);

  // optional: print first few texts
  for (let i = 0; i < Math.min(count, 10); i++) {
    console.log('option', i, ':', (await options.nth(i).textContent()).trim());
  }
});