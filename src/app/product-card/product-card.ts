import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

/** Card displaying a product's image, title, price, and projected actions. */
@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  styleUrl: './product-card.css',
  template: `
    <article>
      <img [src]="imageUrl()" alt="" />
      <h2>{{ name() }}</h2>
      <p class="price">{{ price() | currency: 'USD' }}</p>
      <footer><ng-content /></footer>
    </article>
  `,
})
export class ProductCard {
  /** Product title shown in the card heading. */
  readonly name = input.required<string>();

  /** Unit price in US dollars. */
  readonly price = input.required<number>();

  /** URL of the product illustration. */
  readonly imageUrl = input.required<string>();
}
