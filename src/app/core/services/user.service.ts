import { environment } from '../../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, UserPageResponse, UserRequestDTO, UserUpdateRequestDTO } from '../models/user.model';

const API = environment.apiUrl;

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  getAll(page = 0, size = 10, search = ''): Observable<UserPageResponse> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('search', search);
    return this.http.get<UserPageResponse>(`${API}/admin/users/getAll`, { params });
  }

  getById(id: string): Observable<User> {
    return this.http.get<User>(`${API}/admin/users/get/${id}`);
  }

  create(dto: UserRequestDTO): Observable<{ username: string; message: string }> {
    return this.http.post<{ username: string; message: string }>(`${API}/admin/users/create`, dto);
  }

  update(id: string, dto: UserUpdateRequestDTO): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${API}/admin/users/update/${id}`, dto);
  }

  updateStatus(id: string, status: boolean): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${API}/admin/users/updateStatus/${id}`, { status });
  }
}