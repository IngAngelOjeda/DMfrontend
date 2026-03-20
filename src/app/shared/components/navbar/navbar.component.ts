import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="bg-slate-800 text-white h-16 flex items-center justify-between px-6 shadow-md">
      <span class="text-lg font-semibold tracking-wide">DM Manager</span>
      <div class="flex items-center gap-4">
        <span class="text-sm text-slate-300">{{ userName }}</span>
        <button
          (click)="logout()"
          class="text-sm bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  private auth = inject(AuthService);

  get userName(): string {
    // Decode username from JWT payload stored in sessionStorage
    try {
      const token = this.auth.getToken();
      if (!token) return 'Usuario';
      const payload = JSON.parse(atob(token.split('.')[1]));
      return String(payload['preferred_username'] ?? payload['sub'] ?? 'Usuario');
    } catch {
      return 'Usuario';
    }
  }

  logout(): void {
    this.auth.logout();
  }
}
