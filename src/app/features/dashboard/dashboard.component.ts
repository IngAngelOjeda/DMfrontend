import { Component, inject, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MetricsService } from '../../core/services/metrics.service';
import { DashboardMetrics } from '../../core/models/metrics.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>

      @if (loading()) {
        <div class="text-slate-500">Cargando métricas...</div>
      }

      @if (metrics(); as m) {
        <!-- Cards de resumen -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-blue-500">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Total sesiones</p>
            <p class="text-3xl font-bold text-slate-800 mt-1">{{ m.totalSessions }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-green-500">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Abiertas</p>
            <p class="text-3xl font-bold text-green-600 mt-1">{{ m.openSessions }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-slate-400">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Cerradas</p>
            <p class="text-3xl font-bold text-slate-600 mt-1">{{ m.closedSessions }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-red-400">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Canceladas</p>
            <p class="text-3xl font-bold text-red-500 mt-1">{{ m.cancelledSessions }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-amber-500">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Kilómetros totales</p>
            <p class="text-3xl font-bold text-slate-800 mt-1">{{ m.totalKilometers | number }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-indigo-500">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Vehículos</p>
            <p class="text-3xl font-bold text-slate-800 mt-1">{{ m.totalVehicles }}</p>
          </div>
          <div class="bg-white rounded-xl shadow p-4 border-l-4 border-teal-500">
            <p class="text-xs text-slate-500 font-medium uppercase tracking-wide">Conductores</p>
            <p class="text-3xl font-bold text-slate-800 mt-1">{{ m.totalDrivers }}</p>
          </div>
        </div>

        <!-- Tablas -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <!-- Top vehículos -->
          <div class="bg-white rounded-xl shadow">
            <div class="px-5 py-4 border-b border-slate-100">
              <h2 class="font-semibold text-slate-700">Top vehículos por km</h2>
            </div>
            <table class="w-full text-sm">
              <thead>
                <tr class="text-xs text-slate-400 uppercase border-b border-slate-100">
                  <th class="px-5 py-2 text-left font-medium">Placa</th>
                  <th class="px-5 py-2 text-left font-medium">Marca / Modelo</th>
                  <th class="px-5 py-2 text-right font-medium">Km</th>
                </tr>
              </thead>
              <tbody>
                @for (v of m.topVehiclesByKilometers; track v.vehicleId) {
                  <tr class="border-b border-slate-50 hover:bg-slate-50">
                    <td class="px-5 py-2.5 font-mono text-slate-700">{{ v.plate }}</td>
                    <td class="px-5 py-2.5 text-slate-600">{{ v.brand }} {{ v.model }}</td>
                    <td class="px-5 py-2.5 text-right font-medium text-slate-700">{{ v.kilometers | number }}</td>
                  </tr>
                }
                @if (m.topVehiclesByKilometers.length === 0) {
                  <tr><td colspan="3" class="px-5 py-4 text-slate-400 text-center">Sin datos</td></tr>
                }
              </tbody>
            </table>
          </div>

          <!-- Top conductores -->
          <div class="bg-white rounded-xl shadow">
            <div class="px-5 py-4 border-b border-slate-100">
              <h2 class="font-semibold text-slate-700">Top conductores por km</h2>
            </div>
            <table class="w-full text-sm">
              <thead>
                <tr class="text-xs text-slate-400 uppercase border-b border-slate-100">
                  <th class="px-5 py-2 text-left font-medium">Conductor</th>
                  <th class="px-5 py-2 text-right font-medium">Km</th>
                </tr>
              </thead>
              <tbody>
                @for (d of m.topDriversByKilometers; track d.driverId) {
                  <tr class="border-b border-slate-50 hover:bg-slate-50">
                    <td class="px-5 py-2.5 text-slate-700">{{ d.fullName }}</td>
                    <td class="px-5 py-2.5 text-right font-medium text-slate-700">{{ d.kilometers | number }}</td>
                  </tr>
                }
                @if (m.topDriversByKilometers.length === 0) {
                  <tr><td colspan="2" class="px-5 py-4 text-slate-400 text-center">Sin datos</td></tr>
                }
              </tbody>
            </table>
          </div>

          <!-- Uso por plataforma -->
          <div class="bg-white rounded-xl shadow">
            <div class="px-5 py-4 border-b border-slate-100">
              <h2 class="font-semibold text-slate-700">Uso por plataforma</h2>
            </div>
            <table class="w-full text-sm">
              <thead>
                <tr class="text-xs text-slate-400 uppercase border-b border-slate-100">
                  <th class="px-5 py-2 text-left font-medium">Plataforma</th>
                  <th class="px-5 py-2 text-right font-medium">Sesiones</th>
                  <th class="px-5 py-2 text-right font-medium">Km</th>
                </tr>
              </thead>
              <tbody>
                @for (p of m.sessionsByPlatform; track p.platformId) {
                  <tr class="border-b border-slate-50 hover:bg-slate-50">
                    <td class="px-5 py-2.5 text-slate-700">{{ p.platformName }}</td>
                    <td class="px-5 py-2.5 text-right text-slate-600">{{ p.sessionCount }}</td>
                    <td class="px-5 py-2.5 text-right font-medium text-slate-700">{{ p.totalKilometers | number }}</td>
                  </tr>
                }
                @if (m.sessionsByPlatform.length === 0) {
                  <tr><td colspan="3" class="px-5 py-4 text-slate-400 text-center">Sin datos</td></tr>
                }
              </tbody>
            </table>
          </div>

        </div>
      }
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private metricsService = inject(MetricsService);

  metrics = signal<DashboardMetrics | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    this.metricsService.getDashboard().subscribe({
      next: (data) => { this.metrics.set(data); this.loading.set(false); },
      error: () => { this.loading.set(false); },
    });
  }
}