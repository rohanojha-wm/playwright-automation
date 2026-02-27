/**
 * Image validation utilities for Playwright
 */
import type { Locator, APIRequestContext, Page } from 'playwright';
import { expect } from '@playwright/test';
import { toAbsoluteUrl } from './url';
import type { RunLogger } from './run-logger';

/**
 * Gets the image URL from an img element.
 * Handles lazy-loaded images (lozad) that use data-src until loaded.
 */
export async function getImageUrl(imgLocator: Locator): Promise<string | null> {
  const src = await imgLocator.getAttribute('src');
  const dataSrc = await imgLocator.getAttribute('data-src');
  return src || dataSrc || null;
}

/**
 * Validates that an image URL exists and is non-empty
 */
export function assertImageUrlExists(imageUrl: string | null, contextMessage?: string): asserts imageUrl is string {
  expect(imageUrl, contextMessage ?? 'Image must have src or data-src').toBeTruthy();
  expect((imageUrl as string).length).toBeGreaterThan(0);
}

/**
 * Performs a HEAD request to verify the image URL returns the expected status (default 200)
 */
export async function validateImageUrlWithHead(
  context: APIRequestContext,
  imageUrl: string,
  baseUrl: string,
  expectedStatus = 200
): Promise<number> {
  const absoluteUrl = toAbsoluteUrl(imageUrl, baseUrl);
  const response = await context.head(absoluteUrl);
  expect(response.status(), `Image URL should return ${expectedStatus}`).toBe(expectedStatus);
  return response.status();
}

/**
 * Validates an image element: has valid src/data-src and URL returns 200
 */
export async function validateImageElement(
  context: APIRequestContext,
  page: Page,
  imgLocator: Locator,
  options?: { contextMessage?: string; logger?: RunLogger }
): Promise<{ url: string; status: number }> {
  const imageUrl = await getImageUrl(imgLocator);
  assertImageUrlExists(imageUrl, options?.contextMessage);

  const status = await validateImageUrlWithHead(context, imageUrl, page.url());

  if (options?.logger) {
    const prefix = options?.contextMessage ?? 'Image';
    options.logger.log(`${prefix} image src: ${imageUrl} | status: ${status}`);
  }

  return { url: imageUrl, status };
}

/**
 * Validates images inside each direct child div of a container
 */
export async function validateImagesInContainer(
  context: APIRequestContext,
  page: Page,
  containerLocator: Locator,
  options: {
    count: number;
    childSelector?: string;
    imageSelector?: string;
    logger?: RunLogger;
  }
): Promise<Array<{ index: number; url: string; status: number }>> {
  const { count, childSelector = '> div', imageSelector = 'img', logger } = options;
  const results: Array<{ index: number; url: string; status: number }> = [];

  for (let i = 0; i < count; i++) {
    const div = containerLocator.locator(childSelector).nth(i);
    const img = div.locator(imageSelector).first();
    const result = await validateImageElement(context, page, img, {
      contextMessage: `Div ${i + 1}`,
      logger,
    });
    results.push({ index: i + 1, url: result.url, status: result.status });
  }

  return results;
}
