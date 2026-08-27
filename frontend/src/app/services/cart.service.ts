import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { AddToCartRequest, Cart, UpdateCartRequest } from '../models';
import { API_URL as API } from '../api.config';

@Injectable({ providedIn: 'root' })
export class CartService {
  private countSubject = new BehaviorSubject<number>(0);
  count$ = this.countSubject.asObservable();

  constructor(private http: HttpClient) {}

  private setCount(cart: Cart) {
    const totalItems = cart.items
      ? cart.items.reduce((sum, i) => sum + i.quantity, 0)
      : 0;
    this.countSubject.next(totalItems);
  }

  refreshCount() {
    if (!this.token()) return;
    this.get().subscribe({ next: c => this.setCount(c), error: () => {} });
  }

  private token(): string | null {
    return (typeof localStorage !== 'undefined') ? localStorage.getItem('token') : null;
  }

  get(): Observable<Cart> {
    return this.http.get<Cart>(`${API}/cart`);
  }

  add(body: AddToCartRequest): Observable<Cart> {
    return new Observable<Cart>(observer => {
      this.http.post<Cart>(`${API}/cart`, body).subscribe({
        next: c => { this.setCount(c); observer.next(c); observer.complete(); },
        error: e => observer.error(e)
      });
    });
  }

  updateItem(cartItemId: number, body: UpdateCartRequest): Observable<Cart> {
    return new Observable<Cart>(observer => {
      this.http.put<Cart>(`${API}/cart/${cartItemId}`, body).subscribe({
        next: c => { this.setCount(c); observer.next(c); observer.complete(); },
        error: e => observer.error(e)
      });
    });
  }

  removeItem(cartItemId: number): Observable<Cart> {
    return new Observable<Cart>(observer => {
      this.http.delete<Cart>(`${API}/cart/${cartItemId}`).subscribe({
        next: c => { this.setCount(c); observer.next(c); observer.complete(); },
        error: e => observer.error(e)
      });
    });
  }
}
