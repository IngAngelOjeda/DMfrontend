import { environment } from '../../../environments/environment';
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthRequestDTO, AuthResponseDTO, LogoutRequestDTO, RefreshTokenRequestDTO } from '../models/auth.model';

const API = environment.apiUrl;
const ACCESS_TOKEN_KEY = 'dm_access_token';
const REFRESH_TOKEN_KEY = 'dm_refresh_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private _isAuthenticated = signal(!!sessionStorage.getItem(ACCESS_TOKEN_KEY));
  readonly isAuthenticated = this._isAuthenticated.asReadonly();

  login(credentials: AuthRequestDTO): Observable<AuthResponseDTO> {
    return this.http.post<AuthResponseDTO>(`${API}/auth/login`, credentials).pipe(
      tap((res) => {
        sessionStorage.setItem(ACCESS_TOKEN_KEY, res.access_token);
        sessionStorage.setItem(REFRESH_TOKEN_KEY, res.refresh_token);
        this._isAuthenticated.set(true);
      })
    );
  }

  logout(): void {
    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY);
    if (refreshToken) {
      const body: LogoutRequestDTO = { refreshToken };
      this.http.post(`${API}/auth/logout`, body).subscribe({ error: () => {} });
    }
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<AuthResponseDTO> {
    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY) ?? '';
    const body: RefreshTokenRequestDTO = { refreshToken };
    return this.http.post<AuthResponseDTO>(`${API}/auth/refresh`, body).pipe(
      tap((res) => {
        sessionStorage.setItem(ACCESS_TOKEN_KEY, res.access_token);
        sessionStorage.setItem(REFRESH_TOKEN_KEY, res.refresh_token);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY);
  }
}