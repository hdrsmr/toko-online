import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Cart } from '../../models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  cart!: Cart;
  error = '';
  success = false;
  orderId?: number;

  constructor(private cartService: CartService, private orderService: OrderService, private router: Router) {}

  ngOnInit() {
    this.cartService.get().subscribe(c => this.cart = c);
  }

  placeOrder() {
    this.orderService.checkout().subscribe({
      next: o => {
        this.success = true;
        this.orderId = o.id;
        this.cartService.refreshCount();
      },
      error: e => this.error = e.error?.message || 'Checkout failed'
    });
  }
}
