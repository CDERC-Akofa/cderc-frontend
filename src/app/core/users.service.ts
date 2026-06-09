import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { User } from './api.models';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly api = inject(ApiService);

  getAll(): Observable<User[]> {
    return this.api.request<User[]>({ method: 'GET', path: 'users' });
  }

  getByOrganization(organizationId: number): Observable<User[]> {
    return this.api.request<User[]>({ method: 'GET', path: `users/${organizationId}` });
  }

  create(user: User): Observable<User> {
    return this.api.request<User>({ method: 'POST', path: 'users', body: user });
  }

  getProfile(): Observable<string> {
    return this.api.request<string>({ method: 'GET', path: 'users/profile' });
  }

  getCurrentUserText(): Observable<string> {
    return this.api.request<string>({ method: 'GET', path: 'users/api/user/me' });
  }
}
