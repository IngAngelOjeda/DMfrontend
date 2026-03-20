import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  success(title: string, message?: string): void {
    this.add({ type: 'success', title, message, duration: 3500 });
  }

  error(title: string, message?: string): void {
    this.add({ type: 'error', title, message, duration: 5000 });
  }

  warning(title: string, message?: string): void {
    this.add({ type: 'warning', title, message, duration: 4000 });
  }

  info(title: string, message?: string): void {
    this.add({ type: 'info', title, message, duration: 3500 });
  }

  remove(id: string): void {
    this._toasts.update(list => list.filter(t => t.id !== id));
  }

  private add(toast: Omit<Toast, 'id'>): void {
    const id = crypto.randomUUID();
    this._toasts.update(list => [...list, { ...toast, id }]);
    setTimeout(() => this.remove(id), toast.duration);
  }
}
