import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ProductService, CategoryService } from '../../../services/product.service';
import { OrderService } from '../../../services/order.service';
import { Page, Order } from '../../../models';

interface DayPoint { label: string; revenue: number; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  totalProducts = 0;
  totalOrders = 0;
  totalCategories = 0;
  totalRevenue = 0;
  loading = true;
  error = '';

  chart: DayPoint[] = [];
  maxRevenue = 1;
  private dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    forkJoin({
      products: this.productService.list({ page: 0, size: 1000 }),
      orders: this.orderService.adminList(0, 1000),
      categories: this.categoryService.list()
    }).subscribe({
      next: (res) => {
        const prodPage = res.products as Page<any>;
        const orderPage = res.orders as Page<Order>;
        this.totalProducts = prodPage.totalElements ?? prodPage.content.length;
        this.totalOrders = orderPage.totalElements ?? orderPage.content.length;
        this.totalCategories = res.categories.length;
        this.totalRevenue = orderPage.content.reduce((s, o) => s + (o.totalPrice || 0), 0);
        this.buildChart(orderPage.content);
        this.loading = false;
      },
      error: (e) => {
        this.error = e.error?.message || 'Gagal memuat data dashboard';
        this.loading = false;
      }
    });
  }

  private buildChart(orders: Order[]) {
    const buckets = new Map<string, number>();
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      buckets.set(key, 0);
    }
    for (const o of orders) {
      if (!o.createdAt) continue;
      const key = new Date(o.createdAt).toISOString().slice(0, 10);
      if (buckets.has(key)) buckets.set(key, (buckets.get(key) || 0) + (o.totalPrice || 0));
    }
    this.chart = Array.from(buckets.entries()).map(([key, revenue]) => {
      const d = new Date(key);
      return { label: this.dayNames[d.getDay()], revenue };
    });
    this.maxRevenue = Math.max(1, ...this.chart.map(c => c.revenue));
  }

  barHeight(revenue: number): number {
    return Math.round((revenue / this.maxRevenue) * 100);
  }

  formatShort(v: number): string {
    if (v >= 1000000) return 'Rp' + (v / 1000000).toFixed(1).replace('.0', '') + 'jt';
    if (v >= 1000) return 'Rp' + Math.round(v / 1000) + 'rb';
    return 'Rp' + v;
  }
}
