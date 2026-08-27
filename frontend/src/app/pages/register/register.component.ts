import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

function passwordMatch(c: AbstractControl): ValidationErrors | null {
  const p = c.get('password')?.value;
  const cp = c.get('confirmPassword')?.value;
  return p && cp && p !== cp ? { mismatch: true } : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, { validators: passwordMatch });

  error = '';
  fieldErrors: Record<string, string> = {};
  loading = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  get f() { return this.form.controls; }

  passwordStrength(): number {
    const v = this.f['password'].value || '';
    let s = 0;
    if (v.length >= 6) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return s;
  }

  submit() {
    this.error = '';
    this.fieldErrors = {};
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const v = this.form.getRawValue();
    this.auth.register({ username: v.username!, email: v.email!, password: v.password! }).subscribe({
      next: () => this.router.navigateByUrl('/products'),
      error: (e) => {
        this.loading = false;
        const details: string[] = e.error?.details || [];
        if (details.length) {
          for (const d of details) {
            const idx = d.indexOf(': ');
            const field = idx > -1 ? d.slice(0, idx) : d;
            const msg = idx > -1 ? d.slice(idx + 2) : d;
            this.fieldErrors[field] = msg;
          }
          this.error = e.error?.message || 'Pendaftaran gagal';
        } else {
          this.error = e.error?.message || 'Pendaftaran gagal, silakan coba lagi';
        }
      }
    });
  }
}
