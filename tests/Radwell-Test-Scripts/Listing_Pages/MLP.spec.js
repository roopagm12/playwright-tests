import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  // await page.getByRole('heading', { name: 'We value your privacy' }).click();
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html');
  // await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('link', { name: '+NZM2-250-XKCU +NZM2-250-XKCU' }).click();
  await page.getByRole('link', { name: 'EATON CORPORATION' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/manufacturer/eaton-corporation');
});