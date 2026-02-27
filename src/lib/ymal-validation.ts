/**
 * YMAL (You May Also Like) validation - validates that each div has valid img src/data-src
 * and those image URLs return 200 via HEAD request.
 */

import { chromium } from 'playwright';
import { validateImagesInContainer } from './image';
import { createRunLogger } from './run-logger';

const SELECTORS = {
  consentModalButton: '//*[@id="modal-test-id-consent-modal"]/div/div/div[4]/button',
  youMayAlsoLikeRow: '//section[contains(., "You May")]//div[@class="row"][2]',
} as const;

const EXPECTED_YMAL_ITEM_COUNT = 12;

export type YmalValidationResult = 'Pass' | 'Fail';

/**
 * Runs YMAL validation on the given URL.
 * Returns 'Pass' if each div has valid img src/data-src and all image URLs return 200.
 * Returns 'Fail' otherwise.
 * Logs are written to run-logs/ymal-validation-<timestamp>/log.txt
 */
export async function runYmalValidation(url: string): Promise<YmalValidationResult> {
  const logger = createRunLogger('ymal-validation');
  logger.log(`URL: ${url}`);
  logger.log(`Started: ${new Date().toISOString()}`);

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  page.setDefaultNavigationTimeout(60000);

  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    logger.log(`Page title: ${await page.title()}`);

    // Consent modal may not appear immediately; try to dismiss if present
    try {
      await page.click(SELECTORS.consentModalButton, { timeout: 10000 });
    } catch {
      logger.log('Consent modal not found or already dismissed');
    }

    const ymalDiv = page.locator(SELECTORS.youMayAlsoLikeRow);
    await ymalDiv.waitFor({ state: 'visible', timeout: 15000 });
    const count = await ymalDiv.locator('> div').count();
    logger.log(`Found ${count} items in YMAL section (expected ${EXPECTED_YMAL_ITEM_COUNT})`);
    if (count !== EXPECTED_YMAL_ITEM_COUNT) {
      throw new Error(`Expected ${EXPECTED_YMAL_ITEM_COUNT} items in YMAL section, found ${count}`);
    }
    await validateImagesInContainer(context.request, page, ymalDiv, {
      count: EXPECTED_YMAL_ITEM_COUNT,
      logger,
    });

    logger.log(`Completed: ${new Date().toISOString()} - Pass`);
    return 'Pass';
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger.log(`Failed: ${message}`);
    if (err instanceof Error && err.stack) {
      logger.log(err.stack);
    }
    return 'Fail';
  } finally {
    void browser.close(); // Don't await - prevents hang with headed browser
  }
}
