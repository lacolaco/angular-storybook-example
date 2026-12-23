import { Component, input, model } from '@angular/core';
import { Button } from '../button/button';

/** Quantity stepper for adjusting the item count in a cart. */
@Component({
  selector: 'app-quantity',
  imports: [Button],
  styleUrl: './quantity.css',
  template: `
    <div class="qty" role="group" [attr.aria-label]="label()">
      <app-button
        label="−"
        accessibleName="Decrease"
        [disabled]="value() <= 1"
        (pressed)="value.update((n) => n - 1)"
      />
      <output>{{ value() }}</output>
      <app-button
        label="+"
        accessibleName="Increase"
        [disabled]="value() >= max()"
        (pressed)="value.update((n) => n + 1)"
      />
    </div>
    @if (value() >= max()) {
      <span class="limit">Only {{ max() }} in stock</span>
    }
  `,
})
export class Quantity {
  /** Current selected quantity. */
  readonly value = model.required<number>();

  /** Maximum units available in stock. */
  readonly max = input.required<number>();

  /** Accessible name of the quantity control group. */
  readonly label = input.required<string>();
}
