import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderStatus, Page } from '../models';
import { API_URL as API } from '../api.config';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  checkout(): Observable<Order> {
    return this.http.post<Order>(`${API}/orders`, {});
  }

  myOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${API}/orders`);
  }

  get(id: number): Observable<Order> {
    return this.http.get<Order>(`${API}/orders/${id}`);
  }

  adminList(page = 0, size = 20): Observable<Page<Order>> {
    return this.http.get<Page<Order>>(`${API}/admin/orders`, { params: { page, size } });
  }

  updateStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(`${API}/admin/orders/${id}/status`, { status });
  }
}
