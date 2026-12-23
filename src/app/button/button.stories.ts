import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';

import { Button } from './button';

const meta = preview.meta({
  component: Button,
  tags: ['autodocs', 'vrt'],
  args: {
    label: 'Check out',
    pressed: fn(),
  },
});

export const Primary = meta.story({
  args: {
    variant: 'primary',
  },
});

export const Secondary = meta.story({
  args: {
    label: 'Try again',
  },
});

export const Disabled = Primary.extend({
  args: {
    disabled: true,
  },
});
