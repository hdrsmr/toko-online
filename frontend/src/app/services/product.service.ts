import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, CategoryRequest, Page, Product, ProductRequest } from '../models';
import { API_URL as API } from '../api.config';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private isBrowser: boolean;
  constructor(private http: HttpClient, @Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  list(params: { name?: string; categoryId?: number; page?: number; size?: number }): Observable<Page<Product>> {
    const q: any = {};
    if (params.name) q.name = params.name;
    if (params.categoryId != null) q.categoryId = params.categoryId;
    if (params.page != null) q.page = params.page;
    if (params.size != null) q.size = params.size;
    return this.http.get<Page<Product>>(`${API}/products`, { params: q });
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${API}/products/${id}`);
  }

  create(body: ProductRequest): Observable<Product> {
    return this.http.post<Product>(`${API}/products`, body);
  }

  update(id: number, body: ProductRequest): Observable<Product> {
    return this.http.put<Product>(`${API}/products/${id}`, body);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/products/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private http: HttpClient) {}

  list(): Observable<Category[]> {
    return this.http.get<Category[]>(`${API}/categories`);
  }

  get(id: number): Observable<Category> {
    return this.http.get<Category>(`${API}/categories/${id}`);
  }

  create(body: CategoryRequest): Observable<Category> {
    return this.http.post<Category>(`${API}/categories`, body);
  }

  update(id: number, body: CategoryRequest): Observable<Category> {
    return this.http.put<Category>(`${API}/categories/${id}`, body);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/categories/${id}`);
  }
}
