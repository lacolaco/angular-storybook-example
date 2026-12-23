import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';

import { Quantity } from './quantity';

const meta = preview.meta({
  component: Quantity,
  tags: ['autodocs'],
  args: {
    value: 1,
    max: 3,
    label: 'Quantity of Enamel mug',
    valueChange: fn(),
  },
});

export const Default = meta.story();

export const AtLimit = Default.extend({
  args: {
    value: 3,
  },
});

export const ReachesLimit = Default.extend({
  args: {
    value: 2,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('3');
    await expect(canvas.getByRole('button', { name: 'Increase' })).toBeDisabled();
    await expect(canvas.getByText('Only 3 in stock')).toBeVisible();
  },
});

Default.test('increases the quantity', async ({ canvas, userEvent, args }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Increase' }));
  await expect(canvas.getByRole('status')).toHaveTextContent('2');
  await expect(args.valueChange).toHaveBeenCalledWith(2);
});
