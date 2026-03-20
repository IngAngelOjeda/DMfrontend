import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="bg-slate-900 text-slate-300 w-56 min-h-full flex flex-col">
      <nav class="flex flex-col gap-1 p-4 mt-2">
        @for (item of navItems; track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="bg-slate-700 text-white"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-slate-700 hover:text-white transition-colors"
          >
            <i [class]="item.icon" class="w-4 text-center"></i>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>
    </aside>
  `,
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard',   route: '/dashboard', icon: 'fa-solid fa-gauge' },
    { label: 'Usuarios',    route: '/users',     icon: 'fa-solid fa-users' },
    { label: 'Vehículos',   route: '/vehicles',  icon: 'fa-solid fa-car' },
    { label: 'Conductores', route: '/drivers',   icon: 'fa-solid fa-id-card' },
    { label: 'Plataformas', route: '/platforms', icon: 'fa-solid fa-mobile-screen' },
    { label: 'Sesiones',    route: '/sessions',  icon: 'fa-solid fa-clipboard-list' },
  ];
}