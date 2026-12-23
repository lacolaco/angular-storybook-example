import { afterEach, expect } from 'vitest';
import { page } from 'vitest/browser';

afterEach(async ({ task }) => {
  // This hook also runs for tests that were skipped by tag or failed.
  if (task.result?.state !== 'pass') return;

  await expect(page.elementLocator(document.body)).toMatchScreenshot();
});
