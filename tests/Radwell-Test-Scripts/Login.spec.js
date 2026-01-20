const {test, expect} = require("@playwright/test")

 test('Login test', async ({ page }) => {
  await page.goto(  'https://mcstaging.radwell.eu/uk/customer/account/login',
  { waitUntil: 'networkidle' });

  // await page.pause();
  await page.getByTitle('Email').fill('uk108@yopmail.com');

  await page.getByTitle('Password').fill('Test@123');

  await page.locator('button[name="send"]').click();

  await page.waitForURL('**/customer/account/**');
})