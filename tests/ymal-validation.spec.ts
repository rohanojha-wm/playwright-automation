import { test, expect } from '@playwright/test';
import { runYmalValidation } from '../src/lib/ymal-validation';

const DEFAULT_YMAL_URL = 'https://www.hbomax.com/shows/ballers/94dd6aeb-8b3b-4fbb-9287-5d2711786e9d';

test.describe('YMAL validation', () => {
  test('each div has valid img src/data-src and images return 200', async () => {
    const url = process.env.YMAL_URL ?? DEFAULT_YMAL_URL;
    const result = await runYmalValidation(url);
    expect(result).toBe('Pass');
  });
});
