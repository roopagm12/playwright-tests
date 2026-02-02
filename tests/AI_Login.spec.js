const { test, expect } = require('@playwright/test');

test('AI Login test - Radwell staging', async ({ page }) => {
  // Open homepage
  await page.goto('https://mcstaging.radwell.eu/', { waitUntil: 'networkidle' });

  // Navigate to login page
  await page.goto('https://mcstaging.radwell.eu/uk/customer/account/login', { waitUntil: 'networkidle' });

  // Enter credentials
  await page.getByTitle('Email').fill('uk108@yopmail.com');
  await page.getByTitle('Password').fill('Test@123');

  // Submit
  await page.locator('button[name="send"]').click();

  // Verify successful login (URL contains customer/account)
  await page.waitForURL('**/customer/account/**', { timeout: 15000 });
  await expect(page).toHaveURL(/customer\/account/);
});
