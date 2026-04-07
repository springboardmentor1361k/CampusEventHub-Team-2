import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { map, startWith, catchError, of } from 'rxjs';

import { EventService } from '../../core/services/event.service';
import { EventItem } from '../../models/event.model';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule],
  template: `
@let vm = (vm$ | async) ?? { loading: true, events: [] };

<div class="min-h-screen bg-gradient-to-br from-[#2F4454] via-[#376E6F] to-[#1C3334] px-6 py-10 text-white">
  
  <!-- Page Header -->
  <div class="mb-10 text-center">
    <h1 class="text-4xl font-bold tracking-tight bg-gradient-to-r from-[#DA7B93] to-[#376E6F] bg-clip-text text-transparent">
      Events
    </h1>
    <p class="mt-3 text-sm text-[#DA7B93]/80">
      Discover and join upcoming experiences crafted for thinkers.
    </p>
  </div>

  <!-- Loading State -->
  @if (vm.loading) {
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      @for (i of skeleton; track $index) {
        <div
          class="h-48 animate-pulse rounded-2xl bg-gradient-to-br from-[#2E151B]/60 to-[#376E6F]/40 backdrop-blur-xl"
        ></div>
      }
    </div>
  }

  <!-- Empty State -->
  @if (!vm.loading && vm.events.length === 0) {
    <div
      class="mx-auto max-w-md rounded-3xl border border-[#DA7B93]/30 bg-[#2E151B]/40 backdrop-blur-xl p-12 text-center shadow-2xl"
    >
      <p class="text-lg font-semibold text-[#DA7B93]">
        No events yet
      </p>
      <p class="mt-2 text-sm text-white/70">
        New events will appear here once they are created.
      </p>
    </div>
  }

  <!-- Events Grid -->
  @if (!vm.loading && vm.events.length > 0) {
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      @for (event of vm.events; track event.id) {
        <div
          class="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
        >

          <!-- Gradient Glow Effect -->
          <div class="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br from-[#DA7B93] to-[#376E6F] opacity-20 blur-3xl group-hover:opacity-40 transition"></div>

          <!-- Scope + Category -->
          <div class="relative mb-4 flex items-center justify-between">
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold bg-gradient-to-r from-[#DA7B93] to-[#2E151B] text-white shadow-md"
            >
              {{ event.scope }}
            </span>

            <span class="text-xs text-[#DA7B93]/80">
              {{ event.category }}
            </span>
          </div>

          <!-- Title -->
          <h3 class="relative text-lg font-semibold text-white group-hover:text-[#DA7B93] transition">
            {{ event.title }}
          </h3>

          <!-- Description -->
          <p class="relative mt-2 line-clamp-2 text-sm text-white/70">
            {{ event.description }}
          </p>

          <!-- Footer -->
          <div
            class="relative mt-6 flex items-center justify-between text-xs text-white/60"
          >
            <span class="truncate">{{ event.college?.name }}</span>
            <span class="text-[#DA7B93]">
              {{ event.startDate | date: 'mediumDate' }}
            </span>
          </div>

        </div>
      
    </div>
  }

</div>
`,
})
export class EventListComponent {
  private eventService = inject(EventService);

  skeleton = Array(6);

  vm$ = this.eventService.getEvents().pipe(
    map((res) => ({
      loading: false,
      events: res.events as EventItem[],
    })),
    startWith({
      loading: true,
      events: [] as EventItem[],
    }),
    catchError(() =>
      of({
        loading: false,
        events: [] as EventItem[],
      })
    )
  );
}