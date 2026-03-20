import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { VehicleService } from '../../../core/services/vehicle.service';
import { Vehicle } from '../../../core/models/vehicle.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

const PAGE_SIZE = 10;

@Component({
  selector: 'app-vehicles-list',
  standalone: true,
  imports: [RouterLink, FormsModule, PaginationComponent],
  template: `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-slate-800">Vehículos</h1>
        <a routerLink="/vehicles/new"
          class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          + Nuevo vehículo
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
            placeholder="Buscar por marca, modelo o placa..."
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
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Marca</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Modelo</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Placa</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Año</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (v of pagedVehicles(); track v.id) {
                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 font-medium text-slate-800">{{ v.brand }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ v.model }}</td>
                  <td class="px-4 py-3 font-mono text-slate-700">{{ v.plate }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ v.yearModel }}</td>
                  <td class="px-4 py-3">
                    <span [class]="v.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'"
                      class="text-xs font-medium px-2 py-0.5 rounded-full">
                      {{ v.active ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="5" class="px-4 py-10 text-center text-slate-400">No se encontraron vehículos.</td>
                </tr>
              }
            </tbody>
          </table>

          <app-pagination
            [currentPage]="currentPage()"
            [totalPages]="totalPages()"
            [totalElements]="filteredVehicles().length"
            label="vehículos"
            (pageChange)="currentPage.set($event)"
          />
        </div>
      }
    </div>
  `,
})
export class VehiclesListComponent implements OnInit {
  private vehicleService = inject(VehicleService);

  allVehicles = signal<Vehicle[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  currentPage = signal(0);
  searchTerm = '';

  filteredVehicles = computed(() => {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.allVehicles();
    return this.allVehicles().filter(v =>
      v.brand.toLowerCase().includes(term) ||
      v.model.toLowerCase().includes(term) ||
      v.plate.toLowerCase().includes(term) ||
      String(v.yearModel).includes(term)
    );
  });

  totalPages = computed(() => Math.ceil(this.filteredVehicles().length / PAGE_SIZE) || 1);

  pagedVehicles = computed(() => {
    const start = this.currentPage() * PAGE_SIZE;
    return this.filteredVehicles().slice(start, start + PAGE_SIZE);
  });

  ngOnInit(): void {
    this.vehicleService.getAll(0, 500).subscribe({
      next: (res) => { this.allVehicles.set(res.content); this.loading.set(false); },
      error: (err) => { this.error.set(`Error: ${err.message}`); this.loading.set(false); },
    });
  }

  onSearch(): void {
    this.currentPage.set(0);
  }
}