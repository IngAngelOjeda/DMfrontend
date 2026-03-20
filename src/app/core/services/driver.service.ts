import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Driver, DriverRequestDTO, DriverUpdateRequestDTO } from '../models/driver.model';
import { Page } from '../models/page.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class DriverService {
  private http = inject(HttpClient);

  getAll(page = 0, size = 100): Observable<Page<Driver>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<Driver>>(`${API}/drivers`, { params });
  }

  getById(id: number): Observable<Driver> {
    return this.http.get<Driver>(`${API}/drivers/${id}`);
  }

  create(dto: DriverRequestDTO): Observable<Driver> {
    return this.http.post<Driver>(`${API}/drivers`, dto);
  }

  update(id: number, dto: DriverUpdateRequestDTO): Observable<Driver> {
    return this.http.put<Driver>(`${API}/drivers/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/drivers/${id}`);
  }
}