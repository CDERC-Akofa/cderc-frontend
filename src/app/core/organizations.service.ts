import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Organization } from './api.models';

@Injectable({
  providedIn: 'root',
})
export class OrganizationsService {
  private readonly api = inject(ApiService);

  getAll(): Observable<Organization[]> {
    return this.api.request<Organization[]>({ method: 'GET', path: 'organizations' });
  }

  create(organization: Organization): Observable<Organization> {
    return this.api.request<Organization>({
      method: 'POST',
      path: 'organizations',
      body: organization,
    });
  }
}
