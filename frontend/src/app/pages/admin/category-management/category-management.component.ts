import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../services/product.service';
import { Category, CategoryRequest } from '../../../models';

@Component({
  selector: 'app-category-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-management.component.html'
})
export class CategoryManagementComponent implements OnInit {
  categories: Category[] = [];
  error = '';
  editing: Category | null = null;
  form: CategoryRequest = { name: '', description: '' };

  constructor(private categoryService: CategoryService) {}

  ngOnInit() { this.load(); }

  load() {
    this.categoryService.list().subscribe(c => this.categories = c);
  }

  reset() {
    this.editing = null;
    this.form = { name: '', description: '' };
  }

  edit(c: Category) {
    this.editing = c;
    this.form = { name: c.name, description: c.description || '' };
  }

  submit() {
    this.error = '';
    if (this.editing) {
      this.categoryService.update(this.editing.id, this.form).subscribe({
        next: () => { this.reset(); this.load(); },
        error: e => this.error = e.error?.message || 'Update failed'
      });
    } else {
      this.categoryService.create(this.form).subscribe({
        next: () => { this.reset(); this.load(); },
        error: e => this.error = e.error?.message || 'Create failed'
      });
    }
  }

  remove(c: Category) {
    if (!confirm('Delete category ' + c.name + '?')) return;
    this.categoryService.delete(c.id).subscribe({
      next: () => this.load(),
      error: e => this.error = e.error?.message || 'Delete failed'
    });
  }
}
