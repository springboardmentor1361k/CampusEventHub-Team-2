import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { CollegeService, College } from '../../core/services/college.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
 template: `
<div class="min-h-screen flex items-center justify-center px-4
bg-gradient-to-br from-[#2F4454] via-[#376E6F] to-[#1C3334]">

  <div class="w-full max-w-5xl grid md:grid-cols-2 rounded-3xl overflow-hidden
  shadow-[0_40px_100px_rgba(0,0,0,0.6)] border border-white/10">

    <!-- Left cinematic panel -->
    <div class="hidden md:flex flex-col justify-center p-14
    bg-gradient-to-br from-[#2F4454] via-[#1C3334] to-[#2E151B] text-white">

      <h2 class="text-4xl font-light tracking-wide text-[#DA7B93] mb-5">
        CampusHub
      </h2>

      <p class="text-white/70 max-w-sm leading-relaxed">
        Join your campus network, explore events, and grow your opportunities
        inside a trusted student ecosystem.
      </p>

      <div class="mt-10 h-[2px] w-24
      bg-gradient-to-r from-[#DA7B93] to-[#376E6F]"></div>
    </div>

    <!-- Register form -->
    <div class="bg-white/10 backdrop-blur-2xl p-12 text-white">

      <h1 class="text-3xl font-light mb-10 text-[#DA7B93]">
        Create account
      </h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">

        <!-- Name -->
        <div class="relative">
          <input formControlName="name" placeholder=" "
          class="peer w-full px-4 pt-6 pb-2 rounded-xl
          bg-white/10 border border-white/20
          focus:border-[#DA7B93]
          focus:ring-4 focus:ring-[#DA7B93]/30
          outline-none transition" />
          <label class="absolute left-4 top-2 text-xs text-white/60 transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs">
            Full name
          </label>
        </div>

        <!-- Email -->
        <div class="relative">
          <input type="email" formControlName="email" placeholder=" "
          class="peer w-full px-4 pt-6 pb-2 rounded-xl
          bg-white/10 border border-white/20
          focus:border-[#DA7B93]
          focus:ring-4 focus:ring-[#DA7B93]/30
          outline-none transition" />
          <label class="absolute left-4 top-2 text-xs text-white/60 transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs">
            Email address
          </label>
        </div>

        <!-- Password -->
        <div class="relative">
          <input type="password" formControlName="password" placeholder=" "
          class="peer w-full px-4 pt-6 pb-2 rounded-xl
          bg-white/10 border border-white/20
          focus:border-[#DA7B93]
          focus:ring-4 focus:ring-[#DA7B93]/30
          outline-none transition" />
          <label class="absolute left-4 top-2 text-xs text-white/60 transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
          peer-focus:top-2 peer-focus:text-xs">
            Password
          </label>
        </div>

        <!-- College -->
        <select formControlName="collegeId" (change)="onCollegeChange()"
        class="w-full rounded-xl px-4 py-3
        bg-white/10 border border-white/20
        focus:border-[#376E6F]
        focus:ring-4 focus:ring-[#376E6F]/30
        outline-none transition text-white">
          <option class="text-black" value="">Select your college</option>
          @for (c of colleges; track c.id) {
            <option class="text-black" [value]="c.id">{{ c.name }}</option>
          }
          <option class="text-black" value="OTHER">My college is not listed</option>
        </select>

        <!-- Other college -->
        @if (showOtherCollege()) {
          <div class="relative">
            <input formControlName="collegeName" placeholder=" "
            class="peer w-full px-4 pt-6 pb-2 rounded-xl
            bg-white/10 border border-white/20
            focus:border-[#376E6F]
            focus:ring-4 focus:ring-[#376E6F]/30
            outline-none transition" />
            <label class="absolute left-4 top-2 text-xs text-white/60 transition-all
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
            peer-focus:top-2 peer-focus:text-xs">
              Enter your college
            </label>
          </div>
        }

        <!-- Error -->
        @if (error()) {
          <div class="text-sm text-[#DA7B93] bg-[#DA7B93]/10 border border-[#DA7B93]/30 rounded-xl px-3 py-2">
            {{ error() }}
          </div>
        }

        <!-- Button -->
        <button type="submit" [disabled]="form.invalid || loading()"
        class="w-full py-3 rounded-xl font-medium text-white
        bg-gradient-to-r from-[#DA7B93] to-[#376E6F]
        shadow-[0_15px_40px_rgba(218,123,147,0.35)]
        hover:shadow-[0_20px_60px_rgba(218,123,147,0.45)]
        hover:scale-[1.02] active:scale-[0.98] transition">
          @if (loading()) { Creating account... } @else { Create Account }
        </button>

      </form>

      <p class="text-white/60 text-center mt-7">
        Already have an account?
        <a routerLink="/login"
        class="text-[#DA7B93] hover:text-white transition font-medium">
          Sign in
        </a>
      </p>

    </div>

  </div>

</div>
`
,
})
export class RegisterComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private collegeService = inject(CollegeService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);
  showOtherCollege = signal(false);

  colleges: College[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    collegeId: [''],
    collegeName: [''],
  });

  ngOnInit() {
    this.collegeService.getColleges().subscribe({
      next: (res) => (this.colleges = res.colleges),
    });
  }

  onCollegeChange() {
    const value = this.form.get('collegeId')?.value;
    this.showOtherCollege.set(value === 'OTHER');

    if (value !== 'OTHER') {
      this.form.patchValue({ collegeName: '' });
    }
  }

  onSubmit() {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    const raw = this.form.getRawValue();

    const payload: any = {
      name: raw.name,
      email: raw.email,
      password: raw.password,
      role: 'student',
    };

    // conditional payload (IMPORTANT)
    if (raw.collegeId && raw.collegeId !== 'OTHER') {
      payload.collegeId = raw.collegeId;
    } else {
      payload.collegeName = raw.collegeName;
    }

    this.authService.register(payload).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message || 'Registration failed');
      },
    });
  }
}