import { Component, booleanAttribute, input, output } from '@angular/core';

/** Button that triggers an action on the page. */
@Component({
  selector: 'app-button',
  styleUrl: './button.css',
  template: `
    <button
      type="button"
      [class.primary]="variant() === 'primary'"
      [disabled]="disabled()"
      [attr.aria-label]="accessibleName()"
      (click)="pressed.emit()"
    >
      {{ label() }}
    </button>
  `,
})
export class Button {
  /** Visible text label of the button. */
  readonly label = input.required<string>();

  /** Visual emphasis of the button. */
  readonly variant = input<'primary' | 'secondary'>('secondary');

  /** Whether user interaction is disabled. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Accessible label used when the visible text needs extra context. */
  readonly accessibleName = input<string>();

  /** Emits when the enabled button is activated. */
  readonly pressed = output<void>();
}
