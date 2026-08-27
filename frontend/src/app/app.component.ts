import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  currentUrl = '/';

  constructor(public auth: AuthService, public cart: CartService, private router: Router) {
    this.cart.refreshCount();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: NavigationEnd) => {
      this.currentUrl = e.urlAfterRedirects;
    });
  }

  get isHome(): boolean {
    return this.currentUrl === '/' || this.currentUrl === '/products';
  }

  logout() {
    this.auth.logout();
    this.cart.refreshCount();
    this.router.navigateByUrl('/products');
  }
}
