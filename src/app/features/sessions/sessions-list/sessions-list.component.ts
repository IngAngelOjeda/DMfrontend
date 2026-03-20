import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SessionService } from '../../../core/services/session.service';
import { Session, SessionStatus } from '../../../core/models/session.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-sessions-list',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule, PaginationComponent],
  template: `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-slate-800">Sesiones</h1>
        <a routerLink="/sessions/new"
          class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          + Abrir sesión
        </a>
      </div>

      <!-- Búsqueda y filtros -->
      <div class="flex flex-wrap gap-3 mb-4">
        <div class="relative">
          <span class="absolute inset-y-0 left-3 flex items-center text-slate-400 text-sm">🔍</span>
          <input
            type="text"
            [(ngModel)]="searchTerm"
            (ngModelChange)="onSearch()"
            placeholder="Conductor, placa o plataforma..."
            class="w-64 border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          [(ngModel)]="statusFilter"
          (ngModelChange)="onSearch()"
          class="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">Todos los estados</option>
          <option value="OPEN">Abierta</option>
          <option value="CLOSED">Cerrada</option>
          <option value="CANCELLED">Cancelada</option>
        </select>

        @if (searchTerm || statusFilter) {
          <button
            (click)="clearFilters()"
            class="text-sm text-slate-500 hover:text-slate-700 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            ✕ Limpiar filtros
          </button>
        }
      </div>

      @if (error()) {
        <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">{{ error() }}</div>
      }

      @if (loading()) {
        <div class="flex items-center gap-2 text-slate-500 text-sm py-8">
          <span class="animate-spin">⏳</span> Cargando...
        </div>
      } @else {
        <div class="bg-white rounded-xl shadow overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Conductor</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Vehículo</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Plataforma</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Inicio</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Km inicial</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Estado</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              @for (s of pagedSessions(); track s.id) {
                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 text-slate-800">{{ s.driverFullName }}</td>
                  <td class="px-4 py-3 font-mono text-slate-700">{{ s.vehiclePlate }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ s.platformName }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ s.startTime | date:'dd/MM/yy HH:mm' }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ s.initialMileage }} km</td>
                  <td class="px-4 py-3">
                    <span [class]="statusClass(s.status)"
                      class="text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {{ statusLabel(s.status) }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    @if (s.status === 'OPEN') {
                      <a [routerLink]="['/sessions', s.id, 'close']"
                        class="text-xs text-amber-600 hover:text-amber-800 font-medium underline">
                        Cerrar
                      </a>
                    }
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="px-4 py-10 text-center text-slate-400">
                    No se encontraron sesiones.
                  </td>
                </tr>
              }
            </tbody>
          </table>

          <app-pagination
            [currentPage]="currentPage()"
            [totalPages]="totalPages()"
            [totalElements]="filteredSessions().length"
            label="sesiones"
            (pageChange)="currentPage.set($event)"
          />
        </div>
      }
    </div>
  `,
})
export class SessionsListComponent implements OnInit {
  private sessionService = inject(SessionService);

  allSessions = signal<Session[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  currentPage = signal(0);
  searchTerm = '';
  statusFilter = '';

  filteredSessions = computed(() => {
    const term = this.searchTerm.toLowerCase().trim();
    return this.allSessions().filter(s => {
      const matchesSearch = !term ||
        s.driverFullName.toLowerCase().includes(term) ||
        s.vehiclePlate.toLowerCase().includes(term) ||
        s.platformName.toLowerCase().includes(term);
      const matchesStatus = !this.statusFilter || s.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
  });

  totalPages = computed(() => Math.ceil(this.filteredSessions().length / PAGE_SIZE) || 1);

  pagedSessions = computed(() => {
    const start = this.currentPage() * PAGE_SIZE;
    return this.filteredSessions().slice(start, start + PAGE_SIZE);
  });

  ngOnInit(): void {
    this.sessionService.getAll(0, 500).subscribe({
      next: (res) => { this.allSessions.set(res.content); this.loading.set(false); },
      error: (err) => { this.error.set(`Error: ${err.message}`); this.loading.set(false); },
    });
  }

  onSearch(): void {
    this.currentPage.set(0);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.currentPage.set(0);
  }

  statusClass(status: SessionStatus): string {
    const map: Record<SessionStatus, string> = {
      OPEN: 'bg-green-100 text-green-700',
      CLOSED: 'bg-slate-100 text-slate-500',
      CANCELLED: 'bg-red-100 text-red-600',
    };
    return map[status];
  }

  statusLabel(status: SessionStatus): string {
    const map: Record<SessionStatus, string> = {
      OPEN: 'Abierta',
      CLOSED: 'Cerrada',
      CANCELLED: 'Cancelada',
    };
    return map[status];
  }
}