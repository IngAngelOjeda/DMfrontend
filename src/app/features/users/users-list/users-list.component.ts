import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [FormsModule, PaginationComponent],
  template: `
    <div class="p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-slate-800">Usuarios</h1>
      </div>

      <!-- Búsqueda -->
      <div class="mb-4">
        <div class="relative">
          <span class="absolute inset-y-0 left-3 flex items-center text-slate-400 text-sm">🔍</span>
          <input
            type="text"
            [(ngModel)]="searchTerm"
            (ngModelChange)="onSearch($event)"
            placeholder="Buscar por nombre, usuario o email..."
            class="w-full max-w-sm border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      @if (error()) {
        <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">{{ error() }}</div>
      }

      @if (loading()) {
        <div class="flex items-center gap-2 text-slate-500 text-sm py-8">
          <span class="animate-spin">⏳</span> Cargando...
        </div>
      } @else {
        <div class="bg-white rounded-xl shadow overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Usuario</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Nombre</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Email</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Documento</th>
                <th class="text-left px-4 py-3 text-slate-600 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (u of users(); track u.id) {
                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 font-medium text-slate-800">{{ u.username }}</td>
                  <td class="px-4 py-3 text-slate-700">{{ u.firstName }} {{ u.lastName }}</td>
                  <td class="px-4 py-3 text-slate-600">{{ u.email }}</td>
                  <td class="px-4 py-3 font-mono text-slate-500 text-xs">{{ u.documentNumber }}</td>
                  <td class="px-4 py-3">
                    <span [class]="u.enabled
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-600'"
                      class="text-xs font-medium px-2 py-0.5 rounded-full">
                      {{ u.enabled ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="5" class="px-4 py-10 text-center text-slate-400">
                    No se encontraron usuarios.
                  </td>
                </tr>
              }
            </tbody>
          </table>

          <app-pagination
            [currentPage]="currentPage()"
            [totalPages]="totalPages()"
            [totalElements]="totalElements()"
            label="usuarios"
            (pageChange)="loadPage($event)"
          />
        </div>
      }
    </div>
  `,
})
export class UsersListComponent implements OnInit, OnDestroy {
  private userService = inject(UserService);
  private search$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  users = signal<User[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  currentPage = signal(0);
  totalPages = signal(0);
  totalElements = signal(0);
  searchTerm = '';

  ngOnInit(): void {
    this.loadPage(0);

    this.search$
      .pipe(debounceTime(350), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((term) => this.loadPage(0, term));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(term: string): void {
    this.search$.next(term);
  }

  loadPage(page: number, search = this.searchTerm): void {
    this.loading.set(true);
    this.userService.getAll(page, 10, search).subscribe({
      next: (res) => {
        this.users.set(res.users);
        this.currentPage.set(res.page);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(`Error: ${err.message}`);
        this.loading.set(false);
      },
    });
  }
}
