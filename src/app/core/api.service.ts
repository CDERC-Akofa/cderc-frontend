import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiRequestOptions {
  method: ApiMethod;
  path: string;
  body?: unknown;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl.replace(/\/$/, '');

  request<T>(options: ApiRequestOptions): Observable<T> {
    const url = this.toUrl(options.path);
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = options.body ?? null;

    return this.http.request<T>(options.method, url, {
      body: options.method === 'GET' ? null : body,
      headers,
      params: options.method === 'GET' && this.isRecord(body) ? new HttpParams({ fromObject: body }) : undefined,
    });
  }

  private toUrl(path: string): string {
    const cleanPath = path.replace(/^\//, '');
    return cleanPath ? `${this.baseUrl}/${cleanPath}` : this.baseUrl;
  }

  private isRecord(value: unknown): value is Record<string, string | number | boolean | readonly (string | number | boolean)[]> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }
}
