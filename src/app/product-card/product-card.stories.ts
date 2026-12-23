import preview from '../../../.storybook/preview';
import { argsToTemplate, moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Quantity } from '../quantity/quantity';
import { ProductCard } from './product-card';

const meta = preview.meta({
  component: ProductCard,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [Quantity, Button],
    }),
  ],
  args: {
    name: 'Canvas tote bag',
    price: 24,
    imageUrl: 'products/tote.svg',
  },
  render: (args) => ({
    props: args,
    template: `
      <app-product-card ${argsToTemplate(args)}>
        <app-quantity [value]="1" [max]="8" label="Quantity" />
        <app-button label="Remove" style="margin-left: auto" />
      </app-product-card>
    `,
  }),
});

export const Default = meta.story();

export const LongName = Default.extend({
  args: {
    name: 'Heavyweight organic canvas market tote bag with reinforced cotton webbing handles',
  },
});
