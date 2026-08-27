import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-history.component.html'
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];
  error = '';

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.orderService.myOrders().subscribe({
      next: o => this.orders = o,
      error: e => this.error = e.error?.message || 'Failed to load orders'
    });
  }
}
