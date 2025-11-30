const  {test, expect} = require('@playwright/test');

test('Assertions', async ({page}) => {

 await page.goto('https://demo.nopcommerce.com/register');
 
 await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

 await expect(page).toHaveTitle('nopCommerce demo store. Register');

 const LogoElement= await page.locator("//img[@alt='nopCommerce demo store']");

 await expect(LogoElement).toBeVisible();

 const searchStoreBox = await page.locator("//input[@id='small-searchterms']");

 await expect(searchStoreBox).toBeEnabled();

 const RadioButton = await page.locator("//input[@id='gender-male']");

 await expect(RadioButton).not.toBeChecked();

//  await expect(RadioButton).toBeChecked();

const NewsLetter = await page.locator("//input[@id='Newsletter']");

await expect(NewsLetter).toBeChecked();

const registerButton = await page.locator("//button[@id='register-button']");

await expect(registerButton).toHaveText('Register');

await expect(registerButton).toHaveAttribute('type','submit');

const emailInput= await page.locator("//input[@id='Email']");

await emailInput.fill('test@demo.com');

await expect(emailInput).toHaveValue('test@demo.com');



});