import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
  await page.getByRole('button', { name: 'All Products' }).click();
  // await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Automation and Control Systems' }).click();
  // await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Control Devices Control' }).click();
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: 'Control Units' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/automation-and-control-systems/control-devices/control-units.html');
});