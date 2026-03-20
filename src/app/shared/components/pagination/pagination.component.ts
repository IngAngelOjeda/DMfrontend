import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  standalone: true,
  template: `
    @if (totalPages() > 1 || totalElements() > 0) {
      <div class="flex items-center justify-between px-4 py-3 border-t border-slate-100">
        <span class="text-xs text-slate-500">
          {{ totalElements() }} {{ label() }}
        </span>
        <div class="flex items-center gap-1">
          <button
            (click)="pageChange.emit(0)"
            [disabled]="currentPage() === 0"
            class="text-xs px-2 py-1.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >«</button>
          <button
            (click)="pageChange.emit(currentPage() - 1)"
            [disabled]="currentPage() === 0"
            class="text-xs px-3 py-1.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >‹ Anterior</button>

          <span class="text-xs px-3 py-1.5 text-slate-600 font-medium">
            {{ currentPage() + 1 }} / {{ totalPages() }}
          </span>

          <button
            (click)="pageChange.emit(currentPage() + 1)"
            [disabled]="currentPage() + 1 >= totalPages()"
            class="text-xs px-3 py-1.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >Siguiente ›</button>
          <button
            (click)="pageChange.emit(totalPages() - 1)"
            [disabled]="currentPage() + 1 >= totalPages()"
            class="text-xs px-2 py-1.5 rounded border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
          >»</button>
        </div>
      </div>
    }
  `,
})
export class PaginationComponent {
  currentPage = input.required<number>();
  totalPages = input.required<number>();
  totalElements = input.required<number>();
  label = input<string>('registros');
  pageChange = output<number>();
}