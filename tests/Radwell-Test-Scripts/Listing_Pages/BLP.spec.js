import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html?mode=subcategory');
  // await page.getByRole('region', { name: 'Cookie banner' }).click();
  // await page.getByLabel('About Your Privacy').getByRole('button', { name: 'Reject All' }).click();
  await page.getByRole('link', { name: 'Shop All' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems.html');
  await page.getByRole('link', { name: '.50-11M-01 .50-11M-01 WATTS' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/buy/mueller-steam-specialty-50-11m-01/23669852.html');
  await page.getByRole('link', { name: 'MUELLER STEAM SPECIALTY' }).click();
  // await page.waitForLoadState('networkidle');
  await page.goto('https://mcstaging.radwell.eu/uk/manufacturer/watts?radwell_brand_name=MUELLER%20STEAM%20SPECIALTY');
});