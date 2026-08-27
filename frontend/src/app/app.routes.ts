import { Routes } from '@angular/router';
import { AuthGuard, AdminGuard } from './guards/guards';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/product-list/product-list.component').then(m => m.ProductListComponent) },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) },
  { path: 'products', loadComponent: () => import('./pages/product-list/product-list.component').then(m => m.ProductListComponent) },
  { path: 'products/:id', loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },

  { path: 'cart', loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent), canActivate: [AuthGuard] },
  { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent), canActivate: [AuthGuard] },
  { path: 'orders', loadComponent: () => import('./pages/order-history/order-history.component').then(m => m.OrderHistoryComponent), canActivate: [AuthGuard] },
  { path: 'orders/:id', loadComponent: () => import('./pages/order-detail/order-detail.component').then(m => m.OrderDetailComponent), canActivate: [AuthGuard] },

  { path: 'admin', loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [AdminGuard] },
  { path: 'admin/products', loadComponent: () => import('./pages/admin/product-management/product-management.component').then(m => m.ProductManagementComponent), canActivate: [AdminGuard] },
  { path: 'admin/categories', loadComponent: () => import('./pages/admin/category-management/category-management.component').then(m => m.CategoryManagementComponent), canActivate: [AdminGuard] },
  { path: 'admin/orders', loadComponent: () => import('./pages/admin/order-management/order-management.component').then(m => m.OrderManagementComponent), canActivate: [AdminGuard] },

  { path: '**', redirectTo: '' }
];
