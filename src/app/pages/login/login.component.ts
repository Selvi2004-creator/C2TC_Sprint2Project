import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ShopownerService } from '../../services/shopowner.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  msg = '';
  loading = false;

  // only declaration here
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private api: ShopownerService,
    private router: Router
  ) {
    // form initialization moved INSIDE constructor
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;
    this.loading = true;
    this.msg = '';

    this.api.login(email!, password!).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (typeof res === 'string') {
          this.msg = res;
          return;
        }

        localStorage.setItem('shopowner', JSON.stringify(res));
        this.router.navigateByUrl('/dashboard');
      },
      error: () => {
        this.loading = false;
        this.msg = 'Login failed (backend/CORS issue).';
      },
    });
  }
}
