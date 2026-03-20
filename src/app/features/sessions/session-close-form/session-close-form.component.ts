import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { SessionService } from '../../../core/services/session.service';
import { Session } from '../../../core/models/session.model';

@Component({
  selector: 'app-session-close-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="p-6 max-w-lg">
      <div class="flex items-center gap-3 mb-6">
        <a routerLink="/sessions" class="text-slate-400 hover:text-slate-600">←</a>
        <h1 class="text-2xl font-bold text-slate-800">Cerrar sesión</h1>
      </div>

      @if (session()) {
        @if (session()!.status !== 'OPEN') {
          <div class="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded">
            Esta sesión no está abierta y no puede cerrarse.
          </div>
        } @else {
          <div class="bg-slate-50 rounded-lg border border-slate-200 p-4 mb-4 text-sm text-slate-600 space-y-1">
            <p><span class="font-medium">Conductor:</span> {{ session()!.driverFullName }}</p>
            <p><span class="font-medium">Vehículo:</span> {{ session()!.vehiclePlate }}</p>
            <p><span class="font-medium">Plataforma:</span> {{ session()!.platformName }}</p>
            <p><span class="font-medium">Km inicial:</span> {{ session()!.initialMileage }}</p>
            <p><span class="font-medium">Combustible inicial:</span> {{ session()!.initialFuelLevel }}%</p>
          </div>

          <form [formGroup]="form" (ngSubmit)="submit()" class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Hora de cierre</label>
              <input formControlName="endTime" type="datetime-local"
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Kilometraje final</label>
                <input formControlName="finalMileage" type="number" [min]="session()!.initialMileage"
                  class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                @if (form.get('finalMileage')?.invalid && form.get('finalMileage')?.touched) {
                  <p class="text-red-500 text-xs mt-1">Debe ser ≥ {{ session()!.initialMileage }}</p>
                }
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Combustible final (%)</label>
                <input formControlName="finalFuelLevel" type="number" min="0" max="100"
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
                class="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors">
                {{ submitting() ? 'Cerrando...' : 'Cerrar sesión' }}
              </button>
              <a routerLink="/sessions" class="text-sm text-slate-500 hover:text-slate-700 px-4 py-2">Cancelar</a>
            </div>
          </form>
        }
      }
    </div>
  `,
})
export class SessionCloseFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sessionService = inject(SessionService);
  private router = inject(Router);
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);

  session = signal<Session | null>(null);

  form = this.fb.group({
    endTime: [new Date().toISOString().slice(0, 16), Validators.required],
    finalMileage: [0, [Validators.required, Validators.min(0)]],
    finalFuelLevel: [null as number | null, [Validators.min(0), Validators.max(100)]],
    notes: [''],
  });

  submitting = signal(false);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.sessionService.getById(id).subscribe({
      next: (s) => {
        this.session.set(s);
        this.form.get('finalMileage')?.setValidators([Validators.required, Validators.min(s.initialMileage)]);
        this.form.get('finalMileage')?.setValue(s.initialMileage);
        this.form.get('finalMileage')?.updateValueAndValidity();
      },
      error: () => {},
    });
  }

  submit(): void {
    if (this.form.invalid || !this.session()) return;
    this.submitting.set(true);

    const v = this.form.getRawValue();
    this.sessionService.close(this.session()!.id, {
      endTime: new Date(v.endTime!).toISOString(),
      finalMileage: v.finalMileage!,
      finalFuelLevel: v.finalFuelLevel ?? undefined,
      notes: v.notes || undefined,
    }).subscribe({
      next: () => { this.toast.success('Sesión cerrada', 'La sesión fue cerrada correctamente.'); this.router.navigate(['/sessions']); },
      error: () => { this.submitting.set(false); },
    });
  }
}