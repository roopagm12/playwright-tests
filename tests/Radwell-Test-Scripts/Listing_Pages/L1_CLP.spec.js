import { test, expect } from '@playwright/test';
// import { acceptcookies } from './acceptcookies';

test('test', async ({ page }) => {
  await page.goto('https://mcstaging.radwell.eu/');

  await page.getByRole('button', { name: 'All Products' }).click();
  await page.getByLabel('Main menu').getByRole('link', { name: 'Browse All' }).click();

  await page.goto(
    'https://mcstaging.radwell.eu/uk/catalog/category/view/s/all-categories/id/20779/?mode=subcategory'
  );
  //await page.getByRole('button', { name: 'Accept and Close' }).click();
  await page.getByRole('link', { name: 'Shop All' }).click();
});
