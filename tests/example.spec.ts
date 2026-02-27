import { test, expect } from '@playwright/test';

test.describe('Example automation tests', () => {
  test('has correct page title', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('can navigate to IANA link', async ({ page }) => {
    await page.goto('https://example.com');
    await page.click('a[href="https://www.iana.org/domains/example"]');
    await expect(page).toHaveURL(/iana\.org/);
  });
});
