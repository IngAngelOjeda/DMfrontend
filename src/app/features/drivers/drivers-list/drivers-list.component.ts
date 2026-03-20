import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DriverService } from '../../../core/services/driver.service';
import { Driver } from '../../../core/models/driver.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-drivers-list',
  standalone: true,
  imports: [RouterLink, FormsModule, PaginationComponent],
  template: `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-slate-800">Conductores</h1>
        <a routerLink="/drivers/new"
          class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          + Nuevo conductor
        </a>
      </div>

      <!-- Búsqueda -->
      <div class="mb-4">
        <div class="relative">
          <span class="absolute inset-y-0 left-3 flex items-center text-slate-400 text-sm">🔍</span>
          <input
            type="text"
            [(ngModel)]="searchTerm"
            (ngModelChange)="onSearch()"
            placeholder="Buscar por nombre o documento..."
            class="w-full max-w-sm border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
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
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Nombre</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Documento</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Teléfono</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (d of pagedDrivers(); track d.id) {
                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 font-medium text-slate-800">{{ d.firstName }} {{ d.lastName }}</td>
                  <td class="px-4 py-3 font-mono text-slate-600">{{ d.documentNumber }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ d.phone }}</td>
                  <td class="px-4 py-3">
                    <span [class]="d.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'"
                      class="text-xs font-medium px-2 py-0.5 rounded-full">
                      {{ d.active ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="px-4 py-10 text-center text-slate-400">No se encontraron conductores.</td>
                </tr>
              }
            </tbody>
          </table>

          <app-pagination
            [currentPage]="currentPage()"
            [totalPages]="totalPages()"
            [totalElements]="filteredDrivers().length"
            label="conductores"
            (pageChange)="currentPage.set($event)"
          />
        </div>
      }
    </div>
  `,
})
export class DriversListComponent implements OnInit {
  private driverService = inject(DriverService);

  allDrivers = signal<Driver[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  currentPage = signal(0);
  searchTerm = '';

  filteredDrivers = computed(() => {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.allDrivers();
    return this.allDrivers().filter(d =>
      d.firstName.toLowerCase().includes(term) ||
      d.lastName.toLowerCase().includes(term) ||
      (d.documentNumber ?? '').toLowerCase().includes(term) ||
      (d.phone ?? '').includes(term)
    );
  });

  totalPages = computed(() => Math.ceil(this.filteredDrivers().length / PAGE_SIZE) || 1);

  pagedDrivers = computed(() => {
    const start = this.currentPage() * PAGE_SIZE;
    return this.filteredDrivers().slice(start, start + PAGE_SIZE);
  });

  ngOnInit(): void {
    this.driverService.getAll(0, 500).subscribe({
      next: (res) => { this.allDrivers.set(res.content); this.loading.set(false); },
      error: (err) => { this.error.set(`Error: ${err.message}`); this.loading.set(false); },
    });
  }

  onSearch(): void {
    this.currentPage.set(0);
  }
}