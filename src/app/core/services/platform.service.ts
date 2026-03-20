import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Platform, PlatformRequestDTO, PlatformUpdateRequestDTO } from '../models/platform.model';
import { Page } from '../models/page.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private http = inject(HttpClient);

  getAll(page = 0, size = 100): Observable<Page<Platform>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<Platform>>(`${API}/platforms`, { params });
  }

  getById(id: number): Observable<Platform> {
    return this.http.get<Platform>(`${API}/platforms/${id}`);
  }

  create(dto: PlatformRequestDTO): Observable<Platform> {
    return this.http.post<Platform>(`${API}/platforms`, dto);
  }

  update(id: number, dto: PlatformUpdateRequestDTO): Observable<Platform> {
    return this.http.put<Platform>(`${API}/platforms/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/platforms/${id}`);
  }
}