import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent),
  },

  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./app').then(m => m.AppShellComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/users-list/users-list.component').then(m => m.UsersListComponent),
      },
      {
        path: 'vehicles',
        loadComponent: () =>
          import('./features/vehicles/vehicles-list/vehicles-list.component').then(m => m.VehiclesListComponent),
      },
      {
        path: 'vehicles/new',
        loadComponent: () =>
          import('./features/vehicles/vehicle-form/vehicle-form.component').then(m => m.VehicleFormComponent),
      },
      {
        path: 'drivers',
        loadComponent: () =>
          import('./features/drivers/drivers-list/drivers-list.component').then(m => m.DriversListComponent),
      },
      {
        path: 'drivers/new',
        loadComponent: () =>
          import('./features/drivers/driver-form/driver-form.component').then(m => m.DriverFormComponent),
      },
      {
        path: 'platforms',
        loadComponent: () =>
          import('./features/platforms/platforms-list/platforms-list.component').then(m => m.PlatformsListComponent),
      },
      {
        path: 'platforms/new',
        loadComponent: () =>
          import('./features/platforms/platform-form/platform-form.component').then(m => m.PlatformFormComponent),
      },
      {
        path: 'sessions',
        loadComponent: () =>
          import('./features/sessions/sessions-list/sessions-list.component').then(m => m.SessionsListComponent),
      },
      {
        path: 'sessions/new',
        loadComponent: () =>
          import('./features/sessions/session-open-form/session-open-form.component').then(m => m.SessionOpenFormComponent),
      },
      {
        path: 'sessions/:id/close',
        loadComponent: () =>
          import('./features/sessions/session-close-form/session-close-form.component').then(m => m.SessionCloseFormComponent),
      },
    ],
  },
];