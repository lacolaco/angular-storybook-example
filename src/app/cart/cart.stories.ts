import preview from '../../../.storybook/preview';
import { delay, http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';

import { Cart, type CartItem } from './cart';

const items: CartItem[] = [
  {
    id: 'tote',
    name: 'Canvas tote bag',
    price: 24,
    imageUrl: 'products/tote.svg',
    quantity: 1,
    stock: 8,
  },
  {
    id: 'mug',
    name: 'Enamel mug',
    price: 18,
    imageUrl: 'products/mug.svg',
    quantity: 3,
    stock: 3,
  },
  {
    id: 'apron',
    name: 'Linen apron',
    price: 42,
    imageUrl: 'products/apron.svg',
    quantity: 1,
    stock: 5,
  },
];

const meta = preview.meta({
  component: Cart,
  tags: ['autodocs', 'vrt'],
  // Stories on one Docs page share their MSW handlers. An iframe per story keeps them apart.
  parameters: { docs: { story: { inline: false, height: '720px' } } },
});

export const Filled = meta.story({
  beforeEach({ msw }) {
    msw.use(http.get('/api/cart.json', () => HttpResponse.json(items)));
  },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByRole('heading', { name: 'Canvas tote bag' });
    await Promise.all(Array.from(canvasElement.querySelectorAll('img'), (img) => img.decode()));
  },
});

export const Loading = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/cart.json', async () => {
        await delay('infinite');
        return HttpResponse.json([]);
      }),
    );
  },
});

export const Empty = meta.story({
  beforeEach({ msw }) {
    msw.use(http.get('/api/cart.json', () => HttpResponse.json([])));
  },
  play: async ({ canvas }) => {
    await canvas.findByText('Your cart is empty.');
  },
});

export const LoadFailed = meta.story({
  beforeEach({ msw }) {
    msw.use(http.get('/api/cart.json', () => new HttpResponse(null, { status: 500 })));
  },
  play: async ({ canvas }) => {
    await canvas.findByRole('alert');
  },
});

Filled.test('updates the total when changing a quantity', async ({ canvas, userEvent }) => {
  await canvas.findByText('$120.00');
  await userEvent.click(canvas.getAllByRole('button', { name: 'Increase' })[0]);
  await expect(canvas.getByText('$144.00')).toBeVisible();
});

Filled.test(
  'shows the empty message when removing the last item',
  async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Remove Canvas tote bag' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Enamel mug' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Linen apron' }));
    await expect(canvas.getByText('Your cart is empty.')).toBeVisible();
  },
);

LoadFailed.test(
  'loads the cart when trying again after a failure',
  async ({ canvas, userEvent, msw }) => {
    await canvas.findByRole('alert');
    msw.use(http.get('/api/cart.json', () => HttpResponse.json(items)));
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(await canvas.findByRole('heading', { name: 'Canvas tote bag' })).toBeVisible();
  },
);
