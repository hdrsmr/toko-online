import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, CategoryService } from '../../../services/product.service';
import { Product, Category, ProductRequest } from '../../../models';
import { RupiahInputDirective } from '../../../directives/rupiah-input.directive';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RupiahInputDirective],
  templateUrl: './product-management.component.html'
})
export class ProductManagementComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  error = '';
  editing: Product | null = null;
  form: ProductRequest = { name: '', description: '', price: 0, stock: 0, imageUrl: '', categoryId: undefined };

  constructor(private productService: ProductService, private categoryService: CategoryService) {}

  ngOnInit() {
    this.categoryService.list().subscribe(c => this.categories = c);
    this.load();
  }

  load() {
    this.productService.list({ page: 0, size: 100 }).subscribe(p => this.products = p.content);
  }

  reset() {
    this.editing = null;
    this.form = { name: '', description: '', price: 0, stock: 0, imageUrl: '', categoryId: undefined };
  }

  edit(p: Product) {
    this.editing = p;
    this.form = {
      name: p.name,
      description: p.description || '',
      price: p.price,
      stock: p.stock,
      imageUrl: p.imageUrl || '',
      categoryId: p.categoryId
    };
  }

  submit() {
    this.error = '';
    const body = { ...this.form, categoryId: this.form.categoryId || undefined };
    if (this.editing) {
      this.productService.update(this.editing.id, body).subscribe({
        next: () => { this.reset(); this.load(); },
        error: e => this.error = e.error?.message || 'Update failed'
      });
    } else {
      this.productService.create(body).subscribe({
        next: () => { this.reset(); this.load(); },
        error: e => this.error = e.error?.message || 'Create failed'
      });
    }
  }

  remove(p: Product) {
    if (!confirm('Delete product ' + p.name + '?')) return;
    this.productService.delete(p.id).subscribe({
      next: () => this.load(),
      error: e => this.error = e.error?.message || 'Delete failed'
    });
  }
}
