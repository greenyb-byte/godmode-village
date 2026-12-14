const { test, expect } = require('@playwright/test');
test('game starts, exposes powers, and runs the physics scene', async ({ page }) => {
  await page.goto('file://' + require('path').resolve(__dirname, '../index.html'));
  await expect(page.locator('#intro')).toBeVisible();
  await page.locator('#enter').click();
  await expect(page.locator('#intro')).toBeHidden();
  await expect(page.locator('#alive')).toHaveText('13');
  await page.locator('[data-tool="blast"]').click();
  await expect(page.locator('[data-tool="blast"]')).toHaveClass(/active/);
  await page.locator('#pause').click();
  await expect(page.locator('#pause')).toHaveText('▶ PLAY');
  await page.locator('#reset').click();
  await expect(page.locator('#alive')).toHaveText('13');
});
