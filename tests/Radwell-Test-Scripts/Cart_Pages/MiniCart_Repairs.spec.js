import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  // await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByLabel('Main menu').getByRole('link', { name: 'Browse All' }).click();
  await page.getByRole('link', { name: 'Automation and Control' }).click();
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.getByRole('link', { name: '(V)KR C2 (V)KR C2 KUKA' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/buy/kuka-28v-29kr-c2/25458922.html');
  await page.getByRole('button', { name: 'Request Repair Quote' }).click();
  // await page.locator('#repair-yours-section #request-repair-modal-form div').filter({ hasText: 'Request Repair Quote menu-' }).getByRole('heading').click();
  // await expect(page.getByRole('heading', { name: 'Request Repair Quote' })).toBeVisible();
  // await page.getByRole('textbox', { name: 'Please describe the problem' }).click();
  await page.getByRole('textbox', { name: 'Please describe the problem' }).fill('Test Repair');
  await page.locator('#repair-yours-section label').filter({ hasText: 'Total 3-year Radwell Warranty' }).locator('span').first().click();
  await page.locator('#repair-yours-section').getByTitle('Request Repair Quote').click();
  await page.getByRole('link', { name: 'View Basket' }).click();
});