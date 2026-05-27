import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private readonly api = inject(ApiService);

  getUserInfo(): Observable<string> {
    return this.api.request<string>({ method: 'GET', path: 'admin/api/user/info' });
  }

  getDashboard(): Observable<string> {
    return this.api.request<string>({ method: 'GET', path: 'admin/api/admin/dashboard' });
  }
}
