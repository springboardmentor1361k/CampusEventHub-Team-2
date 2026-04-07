import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { TokenService } from '../core/services/token.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
   <header
  class="sticky top-0 z-30 backdrop-blur-lg shadow-md"
  style="
    background: linear-gradient(
      135deg,
      #2F4454 0%,
      #376E6F 45%,
      #2E151B 100%
    );
  "
>
  <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
    
    <!-- Brand -->
    <h1
      class="text-xl font-bold tracking-wide"
      style="color: #DA7B93"
    >
      Campus Event Hub
    </h1>

    <!-- Right Actions -->
    <div class="flex items-center gap-4">
      @if (!isLoggedIn()) {
        <a
          routerLink="/login"
          class="rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
          style="
            color: #1C3334;
            background: linear-gradient(135deg, #DA7B93, #376E6F);
          "
          onmouseover="this.style.transform='scale(1.05)'"
          onmouseout="this.style.transform='scale(1)'"
        >
          Login
        </a>
      } @else {
        <button
          (click)="logout()"
          class="rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
          style="
            color: #DA7B93;
            background: rgba(46, 21, 27, 0.6);
            border: 1px solid #DA7B93;
          "
          onmouseover="this.style.background='#2E151B'"
          onmouseout="this.style.background='rgba(46, 21, 27, 0.6)'"
        >
          Logout
        </button>
      }
    </div>

  </div>
</header>
  `,
})
export class NavbarComponent {
  private tokenService = inject(TokenService);
  private router = inject(Router);

  //  reactive auth state
  isLoggedIn = this.tokenService.isLoggedIn;


  logout() {
    this.tokenService.clear();
    this.router.navigate(['/login']);
  }

}