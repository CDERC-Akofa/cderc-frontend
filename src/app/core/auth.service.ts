import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthResponse, LoginRequest, RegisterRequest } from './api.models';
import { AuthTokenService } from './auth-token.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly tokenStore = inject(AuthTokenService);

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.api
      .request<AuthResponse>({
        method: 'POST',
        path: 'auth/login',
        body: request,
      })
      .pipe(tap((response) => this.storeToken(response)));
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.api
      .request<AuthResponse>({
        method: 'POST',
        path: 'auth/register',
        body: request,
      })
      .pipe(tap((response) => this.storeToken(response)));
  }

  logout(): void {
    this.tokenStore.clearToken();
  }

  isLoggedIn(): boolean {
    return this.tokenStore.hasToken();
  }

  private storeToken(response: AuthResponse): void {
    if (response.token) {
      this.tokenStore.setToken(response.token);
    }
  }
}
