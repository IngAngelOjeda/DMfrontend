import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { ToastService } from '../../../shared/components/toast/toast.service';
import { ApiError } from '../../../core/models/api-error.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-slate-100 flex items-center justify-center">
      <div class="bg-white rounded-2xl shadow-lg w-full max-w-sm p-8">
        <div class="text-center mb-8">
          <div class="text-4xl mb-3">🚗</div>
          <h1 class="text-2xl font-bold text-slate-800">DM Manager</h1>
          <p class="text-slate-500 text-sm mt-1">Iniciá sesión para continuar</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()" class="flex flex-col gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Usuario</label>
            <input
              formControlName="username"
              type="text"
              placeholder="tu_usuario"
              autocomplete="username"
              class="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              [class.border-red-400]="form.get('username')?.invalid && form.get('username')?.touched"
            />
            @if (form.get('username')?.invalid && form.get('username')?.touched) {
              <p class="text-red-500 text-xs mt-1">El usuario es requerido</p>
            }
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
            <input
              formControlName="password"
              type="password"
              placeholder="••••••••"
              autocomplete="current-password"
              class="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              [class.border-red-400]="form.get('password')?.invalid && form.get('password')?.touched"
            />
            @if (form.get('password')?.invalid && form.get('password')?.touched) {
              <p class="text-red-500 text-xs mt-1">La contraseña es requerida</p>
            }
          </div>

          <button
            type="submit"
            [disabled]="form.invalid || loading()"
            class="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm py-2.5 rounded-lg transition-colors mt-2"
          >
            {{ loading() ? 'Ingresando...' : 'Ingresar' }}
          </button>
        </form>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  loading = signal(false);

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);

    const { username, password } = this.form.getRawValue();
    this.auth.login({ username: username!, password: password! }).subscribe({
      next: () => this.router.navigate(['/users']),
      error: (err) => {
        const body: ApiError | null = err.error ?? null;
        const title = body?.error ?? 'Error de autenticación';
        const message = body?.message ?? 'Credenciales incorrectas';
        this.toast.error(title, message);
        this.loading.set(false);
      },
    });
  }
}