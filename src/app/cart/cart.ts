import { CurrencyPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed } from '@angular/core';
import { Button } from '../button/button';
import { ProductCard } from '../product-card/product-card';
import { Quantity } from '../quantity/quantity';

/** A product line item stored in the shopping cart. */
export interface CartItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly imageUrl: string;
  readonly quantity: number;
  readonly stock: number;
}

/** Shopping cart page displaying loaded items, quantities, and the order summary. */
@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, Button, ProductCard, Quantity],
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  /** Remote cart items loaded from the API and updated locally on user actions. */
  protected readonly cart = httpResource<CartItem[]>(() => '/api/cart.json');

  /** Sum of item prices multiplied by their quantities. */
  protected readonly total = computed(() => {
    if (!this.cart.hasValue()) {
      return 0;
    }
    return this.cart.value().reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  /** Updates the quantity of the matching item in local state. */
  protected updateQuantity(id: string, quantity: number): void {
    this.cart.update((items) =>
      items?.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }

  /** Removes the matching item from local state. */
  protected removeItem(id: string): void {
    this.cart.update((items) => items?.filter((item) => item.id !== id));
  }
}
