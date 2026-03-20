import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardMetrics } from '../models/metrics.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class MetricsService {
  private http = inject(HttpClient);

  getDashboard(): Observable<DashboardMetrics> {
    return this.http.get<DashboardMetrics>(`${API}/metrics/dashboard`);
  }
}