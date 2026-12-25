const { test, expect } = require('@playwright/test');
let errors;
test.beforeEach(async ({ page }) => { errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); }); await page.goto('/'); });
test.afterEach(() => { expect(errors).toEqual([]); });
for (const width of [320, 390, 768, 1280]) test(`no sideways scroll at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('shows a QR, changes language, remembers the shop, downloads', async ({ page }) => {
  await page.locator('#vpa').fill('shop@bank');
  await page.locator('#am').fill('250');
  await expect(page.locator('#qr svg')).toBeVisible();
  await page.locator('#lang').selectOption('hi');
  await expect(page.locator('#pTitle')).toContainText('भुगतान');
  for (const [button, ext] of [['#dl', '.png'], ['#svg', '.svg']]) {
    const [file] = await Promise.all([page.waitForEvent('download'), page.locator(button).click()]);
    expect(file.suggestedFilename()).toContain(ext);
  }
  await page.locator('#keep').click();
  await page.reload();
  await expect(page.locator('#vpa')).toHaveValue('shop@bank');
});
