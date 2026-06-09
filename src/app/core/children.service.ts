import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Child } from './api.models';

@Injectable({
  providedIn: 'root',
})
export class ChildrenService {
  private readonly api = inject(ApiService);

  getAll(): Observable<Child[]> {
    return this.api.request<Child[]>({ method: 'GET', path: 'children' });
  }

  getById(id: number): Observable<Child> {
    return this.api.request<Child>({ method: 'GET', path: `children/${id}` });
  }

  create(child: Child): Observable<Child> {
    return this.api.request<Child>({ method: 'POST', path: 'children', body: child });
  }

  update(id: number, child: Child): Observable<Child> {
    return this.api.request<Child>({ method: 'PUT', path: `children/${id}`, body: child });
  }

  delete(id: number): Observable<void> {
    return this.api.request<void>({ method: 'DELETE', path: `children/${id}` });
  }
}
