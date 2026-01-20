export async function acceptcookies(page) {
  //const frame = page.frameLocator('iframe[id^="sp_message_iframe"]');
  // const acceptBtn = frame.locator('#accept-all');
await page.getByRole('button', { name: 'Accept and Close' }).click();
 }