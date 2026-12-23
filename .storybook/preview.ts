import { definePreview } from '@storybook/angular-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonMsw from 'msw-storybook-addon';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonMsw()],
  parameters: {
    // Fail the test run on accessibility violations instead of only listing them in the UI
    a11y: { test: 'error' },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});