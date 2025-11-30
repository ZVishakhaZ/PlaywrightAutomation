// ...existing code...
const { test, expect } = require('@playwright/test');

test('locators', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

    // open login modal
    await page.locator('#login2').click();

    const username = page.locator('#loginusername');
    const password = page.locator('#loginpassword');
    const loginButton = page.locator("//button[normalize-space()='Log in']");
    const logoutLink = page.locator('#logout2');

    // wait for inputs, fill both username and password
    await expect(username).toBeVisible();
    await username.fill('pavanol');        // set correct username
    await password.fill('test@123');       // set correct password

    await loginButton.click();

    // wait for login to complete and logout link to appear
    await expect(logoutLink).toBeVisible({ timeout: 10000 });
});