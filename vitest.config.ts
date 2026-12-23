import path from 'node:path';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // Forwards Angular build options (styles, assets, zoneless, …) into standalone vitest runs
          storybookAngularVitest({ styles: ['src/styles.css'] }),
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
      // Skip VRT in Storybook's test panel (VITEST_STORYBOOK is set by @storybook/addon-vitest)
      ...(process.env['VITEST_STORYBOOK']
        ? []
        : [
            {
              extends: true,
              plugins: [
                storybookAngularVitest({ styles: ['src/styles.css'] }),
                storybookTest({
                  configDir: path.join(import.meta.dirname, '.storybook'),
                  tags: { include: ['vrt'], skip: ['test-fn'] },
                }),
              ],
              test: {
                name: 'vrt',
                api: { allowWrite: true },
                setupFiles: ['.storybook/vrt.setup.ts'],
                browser: {
                  enabled: true,
                  headless: true,
                  provider: playwright({}),
                  instances: [{ browser: 'chromium' }],
                },
              },
            },
          ]),
    ],
  },
});
