const { test, expect } = require('@playwright/test');

test('Hidden Drop Down', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Fill login credentials
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  // Wait for main menu to appear after login
  const menuItem = page.locator("//a[@class='oxd-main-menu-item active']");
  await expect(menuItem).toBeVisible({ timeout: 10000 });
  await menuItem.click();

  // Wait for 3 seconds to observe result (optional)
  await page.waitForTimeout(3000);
});