/**
 * URL utilities for resolving and validating URLs
 */

/**
 * Converts a relative URL to an absolute URL using the base URL
 */
export function toAbsoluteUrl(url: string, baseUrl: string): string {
  return url.startsWith('http') ? url : new URL(url, baseUrl).href;
}
