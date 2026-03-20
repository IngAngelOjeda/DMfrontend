import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle, VehicleRequestDTO, VehicleUpdateRequestDTO } from '../models/vehicle.model';
import { Page } from '../models/page.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private http = inject(HttpClient);

  getAll(page = 0, size = 10): Observable<Page<Vehicle>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<Vehicle>>(`${API}/vehicles`, { params });
  }

  getById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${API}/vehicles/${id}`);
  }

  create(dto: VehicleRequestDTO): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${API}/vehicles`, dto);
  }

  update(id: number, dto: VehicleUpdateRequestDTO): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${API}/vehicles/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/vehicles/${id}`);
  }
}