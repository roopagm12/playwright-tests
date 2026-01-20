import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  await page.waitForLoadState('networkidle');
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html?mode=subcategory');
  await page.waitForLoadState('networkidle');
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html');
  await page.waitForLoadState('networkidle');
});