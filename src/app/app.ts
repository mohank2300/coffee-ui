import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, timer } from 'rxjs';
import { map, switchMap, shareReplay } from 'rxjs/operators';

import { CoffeeService, Coffee } from './services/coffee.service';
import { OrderService, Order } from './services/order.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  coffees$: Observable<Coffee[]>;
  orders$: Observable<Order[]>;


coffeeDescriptions: Record<string, string> = {
  Espresso: 'Two shots of our featured espresso.',
  Latte: 'Espresso with steamed milk and light foam.',
  Cappuccino: 'Espresso with equal parts milk + foam.',
  Mocha: 'Espresso with dark chocolate and milk.'
};

getCoffeeDescription(c: { name: string }): string {
  return this.coffeeDescriptions[c.name] ?? 'Freshly brewed and crafted in-house.';
}

// ✅ optional helper if you want a per-item quick order button
orderThisCoffee(coffeeId: number): void {
  this.orderForm.coffeeId = coffeeId;
  this.placeOrder();
}


  // ✅ descriptions (frontend)
  private coffeeDesc: Record<string, string> = {
    Espresso: 'Two shots of espresso — bold and intense.',
    Latte: 'Espresso with steamed milk — smooth and creamy.',
    Cappuccino: 'Espresso, steamed milk, and foam — classic balance.',
    Mocha: 'Espresso with chocolate — rich and sweet.',
  };

  orderForm = {
    coffeeId: null as number | null,
    quantity: 1,
    size: 'Grande',
    type: 'HOT',
  };

  placing = false;
  placeError = '';
  placeSuccess = '';

  constructor(
    private coffeeService: CoffeeService,
    private orderService: OrderService
  ) {
    // ✅ add descriptions to coffees
    this.coffees$ = this.coffeeService.getCoffees().pipe(
      map((list) =>
        list.map((c) => ({
          ...c,
          description: this.coffeeDesc[c.name] ?? 'Freshly prepared with premium beans.',
        }))
      ),
      shareReplay(1)
    );

    this.orders$ = timer(0, 2000).pipe(
      switchMap(() => this.orderService.getOrders())
    );
  }

  placeOrder(): void {
    this.placeError = '';
    this.placeSuccess = '';

    if (this.orderForm.coffeeId === null) {
      this.placeError = 'Please select a coffee.';
      return;
    }

    if (!this.orderForm.quantity || this.orderForm.quantity < 1) {
      this.placeError = 'Quantity must be at least 1.';
      return;
    }

    this.placing = true;

    this.orderService
      .placeOrder({
        coffeeId: this.orderForm.coffeeId,
        quantity: this.orderForm.quantity,
        size: this.orderForm.size,
        type: this.orderForm.type,
      })
      .subscribe({
        next: (order) => {
          this.placing = false;
          this.placeSuccess = `Order placed (ID: ${order.orderId ?? 'OK'})`;
        },
        error: (err) => {
          console.error(err);
          this.placing = false;
          this.placeError = 'Failed to place order.';
        },
      });
  }
}
