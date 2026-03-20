import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { SessionService } from '../../../core/services/session.service';
import { DriverService } from '../../../core/services/driver.service';
import { VehicleService } from '../../../core/services/vehicle.service';
import { PlatformService } from '../../../core/services/platform.service';
import { Driver } from '../../../core/models/driver.model';
import { Vehicle } from '../../../core/models/vehicle.model';
import { Platform } from '../../../core/models/platform.model';
import { Session } from '../../../core/models/session.model';

@Component({
  selector: 'app-session-open-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 max-w-xl">
      <div class="flex items-center gap-3 mb-6">
        <a routerLink="/sessions" class="text-slate-400 hover:text-slate-600">←</a>
        <h1 class="text-2xl font-bold text-slate-800">Abrir sesión</h1>
      </div>

      @if (loadingData()) {
        <div class="text-slate-500">Cargando datos...</div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Conductor</label>
            <select formControlName="driverId"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Seleccionar conductor...</option>
              @for (d of availableDrivers(); track d.id) {
                <option [value]="d.id">{{ d.firstName }} {{ d.lastName }} — {{ d.documentNumber }}</option>
              }
            </select>
            @if (availableDrivers().length === 0) {
              <p class="text-amber-600 text-xs mt-1">Todos los conductores activos tienen una sesión abierta.</p>
            }
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Vehículo</label>
            <select formControlName="vehicleId"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Seleccionar vehículo...</option>
              @for (v of availableVehicles(); track v.id) {
                <option [value]="v.id">{{ v.brand }} {{ v.model }} — {{ v.plate }}</option>
              }
            </select>
            @if (availableVehicles().length === 0) {
              <p class="text-amber-600 text-xs mt-1">Todos los vehículos activos tienen una sesión abierta.</p>
            }
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Plataforma</label>
            <select formControlName="platformId"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Seleccionar plataforma...</option>
              @for (p of platforms(); track p.id) {
                <option [value]="p.id">{{ p.name }}</option>
              }
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Hora de inicio</label>
            <input formControlName="startTime" type="datetime-local"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Kilometraje inicial</label>
              <input formControlName="initialMileage" type="number" min="0" placeholder="0"
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Combustible inicial (%)</label>
              <input formControlName="initialFuelLevel" type="number" min="0" max="100" placeholder="100"
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Notas <span class="text-slate-400">(opcional)</span></label>
            <textarea formControlName="notes" rows="2"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
          </div>

          <div class="flex gap-3 pt-2">
            <button type="submit" [disabled]="form.invalid || submitting()"
              class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors">
              {{ submitting() ? 'Abriendo...' : 'Abrir sesión' }}
            </button>
            <a routerLink="/sessions" class="text-sm text-slate-500 hover:text-slate-700 px-4 py-2">Cancelar</a>
          </div>
        </form>
      }
    </div>
  `,
})
export class SessionOpenFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sessionService = inject(SessionService);
  private driverService = inject(DriverService);
  private vehicleService = inject(VehicleService);
  private platformService = inject(PlatformService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.group({
    driverId: ['', Validators.required],
    vehicleId: ['', Validators.required],
    platformId: ['', Validators.required],
    startTime: [new Date().toISOString().slice(0, 16), Validators.required],
    initialMileage: [0, [Validators.required, Validators.min(0)]],
    initialFuelLevel: [100, [Validators.required, Validators.min(0), Validators.max(100)]],
    notes: [''],
  });

  availableDrivers = signal<Driver[]>([]);
  availableVehicles = signal<Vehicle[]>([]);
  platforms = signal<Platform[]>([]);
  loadingData = signal(true);
  submitting = signal(false);

  ngOnInit(): void {
    forkJoin({
      drivers: this.driverService.getAll(0, 100),
      vehicles: this.vehicleService.getAll(0, 100),
      platforms: this.platformService.getAll(0, 100),
      sessions: this.sessionService.getAll(0, 200),
    }).subscribe({
      next: ({ drivers, vehicles, platforms, sessions }) => {
        const openSessions = sessions.content.filter((s: Session) => s.status === 'OPEN');
        const busyDriverIds = new Set(openSessions.map((s: Session) => s.driverId));
        const busyVehicleIds = new Set(openSessions.map((s: Session) => s.vehicleId));

        this.availableDrivers.set(drivers.content.filter((d: Driver) => d.active && !busyDriverIds.has(d.id)));
        this.availableVehicles.set(vehicles.content.filter((v: Vehicle) => v.active && !busyVehicleIds.has(v.id)));
        this.platforms.set(platforms.content.filter((p: Platform) => p.active));
        this.loadingData.set(false);
      },
      error: () => { this.loadingData.set(false); },
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);

    const v = this.form.getRawValue();
    this.sessionService.open({
      driverId: Number(v.driverId),
      vehicleId: Number(v.vehicleId),
      platformId: Number(v.platformId),
      startTime: new Date(v.startTime!).toISOString(),
      initialMileage: v.initialMileage!,
      initialFuelLevel: v.initialFuelLevel!,
      notes: v.notes || undefined,
    }).subscribe({
      next: () => { this.toast.success('Sesión abierta', 'La sesión fue abierta correctamente.'); this.router.navigate(['/sessions']); },
      error: () => { this.submitting.set(false); },
    });
  }
}