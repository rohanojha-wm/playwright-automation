/**
 * Page interaction helpers for Playwright
 */
import type { Page } from 'playwright';

/**
 * Clicks an element by selector (supports CSS and XPath)
 */
export async function clickElement(page: Page, selector: string): Promise<void> {
  await page.click(selector);
}

/**
 * Dismisses a consent/modal by clicking the accept/agree button
 */
export async function dismissConsentModal(page: Page, buttonSelector: string): Promise<void> {
  await page.click(buttonSelector);
}
