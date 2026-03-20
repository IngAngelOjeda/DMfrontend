import { Component, inject } from '@angular/core';
import { ToastService, Toast } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed bottom-5 right-5 z-50 flex flex-col gap-3 w-80">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="flex items-start gap-3 rounded-xl px-4 py-3 shadow-lg border text-sm transition-all"
          [class]="toastClass(toast)"
        >
          <span class="text-lg leading-none mt-0.5 shrink-0">{{ toastIcon(toast) }}</span>
          <div class="flex-1 min-w-0">
            <p class="font-semibold leading-tight">{{ toast.title }}</p>
            @if (toast.message) {
              <p class="mt-0.5 opacity-80 text-xs leading-snug">{{ toast.message }}</p>
            }
          </div>
          <button
            (click)="toastService.remove(toast.id)"
            class="shrink-0 opacity-50 hover:opacity-100 text-base leading-none transition-opacity"
          >✕</button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  toastService = inject(ToastService);

  toastClass(toast: Toast): string {
    const map = {
      success: 'bg-green-50 border-green-200 text-green-800',
      error:   'bg-red-50 border-red-200 text-red-800',
      warning: 'bg-amber-50 border-amber-200 text-amber-800',
      info:    'bg-blue-50 border-blue-200 text-blue-800',
    };
    return map[toast.type];
  }

  toastIcon(toast: Toast): string {
    const map = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    return map[toast.type];
  }
}