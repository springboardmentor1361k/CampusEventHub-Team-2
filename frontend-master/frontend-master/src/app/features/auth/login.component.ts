import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { TokenService } from '../../core/services/token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  
template: `
<div class="min-h-screen flex items-center justify-center px-4
bg-gradient-to-br from-[#2F4454] via-[#376E6F] to-[#1C3334]">

  <div class="w-full max-w-5xl grid md:grid-cols-2 rounded-3xl
  overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.5)]
  backdrop-blur-xl border border-white/10">

    <!-- Illustration Panel -->
    <div class="hidden md:flex flex-col justify-center items-center
    bg-gradient-to-br from-[#2E151B] via-[#DA7B93] to-[#2F4454]
    text-white p-12 relative">

      <div class="absolute inset-0 bg-black/25"></div>

      <div class="relative z-10 text-center space-y-6">
        <div class="text-5xl drop-shadow-lg">✨</div>
        <h2 class="text-3xl font-semibold tracking-wide">CampusHub</h2>
        <p class="text-white/90 text-sm max-w-xs">
          Discover events, build connections, and grow your campus presence.
        </p>
      </div>
    </div>

    <!-- Login Form -->
    <div class="bg-[#2F4454]/85 backdrop-blur-xl p-10">

      <h1 class="text-3xl font-semibold text-white mb-10">
        Welcome back
      </h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-7">

        <!-- Email -->
        <div class="relative">
          <input
            type="email"
            formControlName="email"
            placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 rounded-xl
            border border-[#376E6F]
            focus:border-[#DA7B93]
            focus:ring-4 focus:ring-[#DA7B93]/40
            outline-none transition bg-[#1C3334]/70 text-white"
          />
          <label class="absolute left-4 top-2 text-xs text-white/70 transition-all
            peer-placeholder-shown:top-4
            peer-placeholder-shown:text-sm
            peer-focus:top-2
            peer-focus:text-xs">
            Email address
          </label>
        </div>

        <!-- Password -->
        <div class="relative">
          <input
            type="password"
            formControlName="password"
            placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 rounded-xl
            border border-[#376E6F]
            focus:border-[#DA7B93]
            focus:ring-4 focus:ring-[#DA7B93]/40
            outline-none transition bg-[#1C3334]/70 text-white"
          />
          <label class="absolute left-4 top-2 text-xs text-white/70 transition-all
            peer-placeholder-shown:top-4
            peer-placeholder-shown:text-sm
            peer-focus:top-2
            peer-focus:text-xs">
            Password
          </label>
        </div>

        <!-- Error -->
        @if (error()) {
          <div class="text-sm text-white bg-[#DA7B93]/20 border border-[#DA7B93]/50 rounded-xl px-3 py-2 backdrop-blur">
            {{ error() }}
          </div>
        }

        <!-- Submit -->
        <button
          type="submit"
          [disabled]="form.invalid || loading()"
          class="w-full py-3 rounded-xl text-white font-medium
          bg-gradient-to-r from-[#DA7B93] via-[#DA7B93] to-[#376E6F]
          shadow-[0_10px_30px_rgba(218,123,147,0.45)]
          hover:shadow-[0_15px_40px_rgba(218,123,147,0.6)]
          hover:scale-[1.02]
          active:scale-[0.98] transition">
          @if (loading()) { Signing in... } @else { Sign in }
        </button>

      </form>

      <p class="text-sm text-white/70 text-center mt-7">
        Don’t have an account?
        <a routerLink="/register"
           class="font-medium text-[#DA7B93] hover:text-white hover:underline transition">
          Create one
        </a>
      </p>

    </div>

  </div>

</div>
`

}
)
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private tokenService = inject(TokenService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    this.authService.login(this.form.getRawValue()).subscribe({
      next: (res: any) => {
        this.loading.set(false);
        this.tokenService.setToken(res.token);

        const payload = JSON.parse(atob(res.token.split('.')[1]));
        this.tokenService.setUser(payload);

        this.router.navigate(['/events']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Login failed');
      },
    });
  }
}