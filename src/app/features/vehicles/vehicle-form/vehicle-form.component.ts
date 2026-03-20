import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { Router, RouterLink } from '@angular/router';
import { VehicleService } from '../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 max-w-lg">
      <div class="flex items-center gap-3 mb-6">
        <a routerLink="/vehicles" class="text-slate-400 hover:text-slate-600">←</a>
        <h1 class="text-2xl font-bold text-slate-800">Nuevo vehículo</h1>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Marca</label>
          <input formControlName="brand" type="text" placeholder="Toyota"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('brand')?.invalid && form.get('brand')?.touched) {
            <p class="text-red-500 text-xs mt-1">La marca es requerida</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Modelo</label>
          <input formControlName="model" type="text" placeholder="Corolla"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('model')?.invalid && form.get('model')?.touched) {
            <p class="text-red-500 text-xs mt-1">El modelo es requerido</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Placa</label>
          <input formControlName="plate" type="text" placeholder="ABC-123"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('plate')?.invalid && form.get('plate')?.touched) {
            <p class="text-red-500 text-xs mt-1">La placa es requerida</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Año</label>
          <input formControlName="yearModel" type="number" placeholder="2024" min="1900" max="2100"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('yearModel')?.invalid && form.get('yearModel')?.touched) {
            <p class="text-red-500 text-xs mt-1">Año requerido (1900-2100)</p>
          }
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" [disabled]="form.invalid || submitting()"
            class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors">
            {{ submitting() ? 'Guardando...' : 'Guardar' }}
          </button>
          <a routerLink="/vehicles" class="text-sm text-slate-500 hover:text-slate-700 px-4 py-2">Cancelar</a>
        </div>
      </form>
    </div>
  `,
})
export class VehicleFormComponent {
  private fb = inject(FormBuilder);
  private vehicleService = inject(VehicleService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.group({
    brand: ['', Validators.required],
    model: ['', Validators.required],
    plate: ['', Validators.required],
    yearModel: [new Date().getFullYear(), [Validators.required, Validators.min(1900), Validators.max(2100)]],
  });

  submitting = signal(false);

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);

    const v = this.form.getRawValue();
    this.vehicleService.create({ brand: v.brand!, model: v.model!, plate: v.plate!, yearModel: v.yearModel! }).subscribe({
      next: () => { this.toast.success('Vehículo creado', 'El vehículo fue creado correctamente.'); this.router.navigate(['/vehicles']); },
      error: () => { this.submitting.set(false); },
    });
  }
}