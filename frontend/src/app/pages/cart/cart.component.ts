import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cart!: Cart;
  error = '';

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.cartService.get().subscribe({
      next: c => this.cart = c,
      error: e => this.error = e.error?.message || 'Failed to load cart'
    });
  }

  update(itemId: number, qty: number) {
    if (qty < 1) qty = 1;
    this.cartService.updateItem(itemId, { quantity: qty }).subscribe({
      next: c => this.cart = c,
      error: e => this.error = e.error?.message || 'Update failed'
    });
  }

  remove(itemId: number) {
    this.cartService.removeItem(itemId).subscribe({
      next: c => this.cart = c,
      error: e => this.error = e.error?.message || 'Remove failed'
    });
  }
}
