import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  error = '';
  loading = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const v = this.form.value;
    this.auth.login({ username: v.username!, password: v.password! }).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || (this.auth.isAdmin() ? '/admin' : '/products');
        this.router.navigateByUrl(returnUrl);
      },
      error: (e) => {
        this.error = e.error?.message || 'Login failed';
        this.loading = false;
      }
    });
  }
}
