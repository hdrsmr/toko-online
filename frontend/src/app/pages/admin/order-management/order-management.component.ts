import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../services/order.service';
import { Order, OrderStatus, Page } from '../../../models';

@Component({
  selector: 'app-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './order-management.component.html'
})
export class OrderManagementComponent implements OnInit {
  orders: Order[] = [];
  error = '';
  page = 0;
  size = 20;
  totalPages = 0;
  statuses: OrderStatus[] = ['PENDING', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED'];

  constructor(private orderService: OrderService) {}

  ngOnInit() { this.load(); }

  load() {
    this.orderService.adminList(this.page, this.size).subscribe({
      next: (p: Page<Order>) => { this.orders = p.content; this.totalPages = p.totalPages; },
      error: e => this.error = e.error?.message || 'Failed to load orders'
    });
  }

  updateStatus(o: Order, status: OrderStatus) {
    this.orderService.updateStatus(o.id, status).subscribe({
      next: updated => { o.status = updated.status; },
      error: e => this.error = e.error?.message || 'Update failed'
    });
  }

  prev() { if (this.page > 0) { this.page--; this.load(); } }
  next() { if (this.page + 1 < this.totalPages) { this.page++; this.load(); } }
}
