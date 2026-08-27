import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService, CategoryService } from '../../services/product.service';
import { Product, Category, Page } from '../../models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  name = '';
  categoryId: number | null = null;
  page = 0;
  size = 12;
  totalPages = 0;
  loading = false;

  constructor(private productService: ProductService, private categoryService: CategoryService) {}

  ngOnInit() {
    this.categoryService.list().subscribe(c => this.categories = c);
    this.load();
  }

  load() {
    this.loading = true;
    this.productService.list({ name: this.name, categoryId: this.categoryId ?? undefined, page: this.page, size: this.size }).subscribe({
      next: (p: Page<Product>) => {
        this.products = p.content;
        this.totalPages = p.totalPages;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  search() {
    this.page = 0;
    this.load();
  }

  prev() {
    if (this.page > 0) { this.page--; this.load(); }
  }

  next() {
    if (this.page + 1 < this.totalPages) { this.page++; this.load(); }
  }
}
