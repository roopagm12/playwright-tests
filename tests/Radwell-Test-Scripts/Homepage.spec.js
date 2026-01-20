import { test, expect } from '@playwright/test';

test('Homepage test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');
 // await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('link', { name: 'PLCs/Machine Control Shop Now' }).click();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.locator('div').filter({ hasText: /^Browse All$/ }).getByRole('link').click();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Browse All' }).nth(1).click();
  await page.getByRole('link', { name: 'Store logo' }).click();
  await page.getByRole('link', { name: 'Siemens' }).click();
  await page.goto('https://mcstaging.radwell.eu/uk/manufacturer/siemens');
});