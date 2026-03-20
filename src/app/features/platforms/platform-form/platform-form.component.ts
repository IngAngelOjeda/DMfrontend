import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { Router, RouterLink } from '@angular/router';
import { PlatformService } from '../../../core/services/platform.service';

@Component({
  selector: 'app-platform-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 max-w-lg">
      <div class="flex items-center gap-3 mb-6">
        <a routerLink="/platforms" class="text-slate-400 hover:text-slate-600">←</a>
        <h1 class="text-2xl font-bold text-slate-800">Nueva plataforma</h1>
      </div>

      <form [formGroup]="form" (ngSubmit)="submit()" class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Nombre</label>
          <input formControlName="name" type="text" placeholder="Uber"
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          @if (form.get('name')?.invalid && form.get('name')?.touched) {
            <p class="text-red-500 text-xs mt-1">El nombre es requerido</p>
          }
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
          <textarea formControlName="description" rows="3" placeholder="Plataforma de transporte..."
            class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
          @if (form.get('description')?.invalid && form.get('description')?.touched) {
            <p class="text-red-500 text-xs mt-1">La descripción es requerida</p>
          }
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" [disabled]="form.invalid || submitting()"
            class="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors">
            {{ submitting() ? 'Guardando...' : 'Guardar' }}
          </button>
          <a routerLink="/platforms" class="text-sm text-slate-500 hover:text-slate-700 px-4 py-2">Cancelar</a>
        </div>
      </form>
    </div>
  `,
})
export class PlatformFormComponent {
  private fb = inject(FormBuilder);
  private platformService = inject(PlatformService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
  });

  submitting = signal(false);

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);

    const value = this.form.getRawValue();
    this.platformService.create({
      name: value.name!,
      description: value.description!,
    }).subscribe({
      next: () => { this.toast.success('Plataforma creada', 'La plataforma fue creada correctamente.'); this.router.navigate(['/platforms']); },
      error: () => { this.submitting.set(false); },
    });
  }
}