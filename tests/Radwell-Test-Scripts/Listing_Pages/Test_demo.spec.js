import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  // await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/building-maintenance-and-safety.html?mode=subcategory');
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/building-maintenance-and-safety.html');
});