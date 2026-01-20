import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html');
  // await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('link', { name: '(V)KR C2 (V)KR C2 KUKA' }).click();
  await page.locator('#toggledivCheckboxElement').click();
  await page.getByTitle('Add to Basket').click();
  await page.getByLabel('Help Center').getByText('Basket', { exact: true }).click();
 //  await page.getByText('Subtotal').click();
  page.getByText('Subtotal');
  // await page.getByText('Subtotal').click();
  await page.getByRole('link', { name: 'View Basket' }).click();
  //await page.waitForLoadState('networkidle');
});