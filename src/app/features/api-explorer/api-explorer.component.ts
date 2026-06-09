import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { ApiMethod, ApiService } from '../../core/api.service';
import { environment } from '../../../environments/environment';

type RequestState = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-api-explorer',
  imports: [FormsModule, JsonPipe],
  templateUrl: './api-explorer.component.html',
  styleUrl: './api-explorer.component.scss',
})
export class ApiExplorerComponent {
  private readonly api = inject(ApiService);

  readonly apiUrl = environment.apiUrl;
  readonly methods: ApiMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  readonly state = signal<RequestState>('idle');
  readonly response = signal<unknown>(null);
  readonly error = signal<string | null>(null);
  readonly statusLabel = computed(() => {
    switch (this.state()) {
      case 'loading':
        return 'Lade...';
      case 'success':
        return 'Erfolgreich';
      case 'error':
        return 'Fehler';
      default:
        return 'Bereit';
    }
  });

  method: ApiMethod = 'GET';
  path = '';
  body = '{\n  \n}';

  send(): void {
    this.error.set(null);
    this.response.set(null);

    const parsedBody = this.parseBody();
    if (parsedBody instanceof Error) {
      this.state.set('error');
      this.error.set(parsedBody.message);
      return;
    }

    this.state.set('loading');
    this.api
      .request<unknown>({
        method: this.method,
        path: this.path,
        body: parsedBody,
      })
      .pipe(finalize(() => this.state.update((state) => (state === 'loading' ? 'idle' : state))))
      .subscribe({
        next: (result) => {
          this.state.set('success');
          this.response.set(result);
        },
        error: (error: unknown) => {
          this.state.set('error');
          this.error.set(this.formatError(error));
        },
      });
  }

  private parseBody(): unknown | Error {
    if (!this.body.trim()) {
      return null;
    }

    try {
      return JSON.parse(this.body);
    } catch {
      return new Error('Der Request-Body ist kein gültiges JSON.');
    }
  }

  private formatError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      return `${error.status || 'Netzwerk'}: ${error.error?.message ?? error.message}`;
    }

    return 'Die Anfrage konnte nicht ausgeführt werden.';
  }
}
