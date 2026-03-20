import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Session, OpenSessionRequestDTO, CloseSessionRequestDTO } from '../models/session.model';
import { Page } from '../models/page.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class SessionService {
  private http = inject(HttpClient);

  getAll(page = 0, size = 10): Observable<Page<Session>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<Session>>(`${API}/sessions`, { params });
  }

  getById(id: number): Observable<Session> {
    return this.http.get<Session>(`${API}/sessions/${id}`);
  }

  open(dto: OpenSessionRequestDTO): Observable<Session> {
    return this.http.post<Session>(`${API}/sessions`, dto);
  }

  close(id: number, dto: CloseSessionRequestDTO): Observable<Session> {
    return this.http.patch<Session>(`${API}/sessions/${id}/close`, dto);
  }
}