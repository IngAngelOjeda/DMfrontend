import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { ToastService } from '../../shared/components/toast/toast.service';
import { ApiError } from '../models/api-error.model';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((httpError) => {
      const body: ApiError | null = httpError.error ?? null;
      const status: number = httpError.status;

      // No mostrar toast en los endpoints de auth (el componente de login maneja el error inline)
      const isAuthEndpoint = req.url.includes('/auth/login') || req.url.includes('/auth/refresh');

      if (!isAuthEndpoint) {
        const title = body?.error ?? httpErrorTitle(status);
        const message = buildMessage(body);
        toast.error(title, message);
      }

      if (status === 401 && !isAuthEndpoint) {
        auth.logout();
      }

      return throwError(() => httpError);
    })
  );
};

function buildMessage(body: ApiError | null): string | undefined {
  if (!body) return undefined;

  if (body.fieldErrors?.length) {
    return body.fieldErrors.map(f => `${f.field}: ${f.message}`).join(' · ');
  }

  return body.message || undefined;
}

function httpErrorTitle(status: number): string {
  const titles: Record<number, string> = {
    400: 'Solicitud inválida',
    401: 'No autorizado',
    403: 'Acceso denegado',
    404: 'No encontrado',
    409: 'Conflicto',
    422: 'Regla de negocio',
    500: 'Error del servidor',
    503: 'Servicio no disponible',
  };
  return titles[status] ?? `Error ${status}`;
}