import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product!: Product;
  quantity = 1;
  message = '';
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cart: CartService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.get(id).subscribe(p => this.product = p);
  }

  addToCart() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigateByUrl('/login?returnUrl=/products/' + this.product.id);
      return;
    }
    this.cart.add({ productId: this.product.id, quantity: this.quantity }).subscribe({
      next: () => { this.message = 'Added to cart'; setTimeout(() => this.message = '', 2000); },
      error: (e) => this.error = e.error?.message || 'Failed to add'
    });
  }
}
