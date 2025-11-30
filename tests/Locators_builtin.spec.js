const { test, expect } = require('@playwright/test');

test('Locators_builtin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // get locator (no need to await)
  const logo = page.getByAltText('company-branding');
  // use options object for timeout
  await expect(logo).toBeVisible({ timeout: 5000 });

  const username = page.getByPlaceholder('Username');
  const password = page.getByPlaceholder('Password');

  // await fill actions (no need to assign the result)
  await username.fill('Admin');
  await password.fill('admin123');

  // click submit
  await page.getByRole('button', { type: 'submit' }).click();

  // optional: wait for a post-login element to appear
  // await expect(page.getByText('Dashboard')).toBeVisible({ timeout: 10000 });

  await expect (await page.getByText('manda user')).toBeVisible({ timeout: 10000 });
});