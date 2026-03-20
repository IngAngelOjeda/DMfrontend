import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { Router, RouterLink } from '@angular/router';
import { DriverService } from '../../../core/services/driver.service';

@Component({
  selector: 'app-driver-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 max-w-lg">
      <div class="flex items-center gap-3 mb-6">
        <a routerLink="/drivers" class="text-slate-400 hover:text-slate-600">←</a>
        <h1 class="text-2xl font-bold text-slate-800">Nuevo conductor</h1>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
            <input formControlName="firstName" type="text" placeholder="Juan"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            @if (form.get('firstName')?.invalid && form.get('firstName')?.touched) {
              <p class="text-red-500 text-xs mt-1">Requerido</p>
            }
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Apellido</label>
            <input formControlName="lastName" type="text" placeholder="Pérez"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            @if (form.get('lastName')?.invalid && form.get('lastName')?.touched) {
              <p class="text-red-500 text-xs mt-1">Requerido</p>
            }
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Número de documento</label>
          <input formControlName="documentNumber" type="text" placeholder="12345678"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('documentNumber')?.invalid && form.get('documentNumber')?.touched) {
            <p class="text-red-500 text-xs mt-1">El documento es requerido</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
          <input formControlName="phone" type="tel" placeholder="+54 11 1234-5678"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('phone')?.invalid && form.get('phone')?.touched) {
            <p class="text-red-500 text-xs mt-1">El teléfono es requerido</p>
          }
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" [disabled]="form.invalid || submitting()"
            class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors">
            {{ submitting() ? 'Guardando...' : 'Guardar' }}
          </button>
          <a routerLink="/drivers" class="text-sm text-slate-500 hover:text-slate-700 px-4 py-2">Cancelar</a>
        </div>
      </form>
    </div>
  `,
})
export class DriverFormComponent {
  private fb = inject(FormBuilder);
  private driverService = inject(DriverService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    documentNumber: ['', Validators.required],
    phone: ['', Validators.required],
  });

  submitting = signal(false);

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);

    const value = this.form.getRawValue();
    this.driverService.create({
      firstName: value.firstName!,
      lastName: value.lastName!,
      documentNumber: value.documentNumber!,
      phone: value.phone!,
    }).subscribe({
      next: () => { this.toast.success('Conductor creado', 'El conductor fue creado correctamente.'); this.router.navigate(['/drivers']); },
      error: () => { this.submitting.set(false); },
    });
  }
}