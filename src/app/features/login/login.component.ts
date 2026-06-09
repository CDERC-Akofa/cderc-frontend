import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  email = '';
  password = '';

  login(): void {
    this.error.set(null);

    if (!this.email.trim() || !this.password) {
      this.error.set('Bitte E-Mail und Passwort eingeben.');
      return;
    }

    this.loading.set(true);
    this.auth.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigateByUrl('/dashboard');
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.error.set(this.formatError(error));
      },
    });
  }

  private formatError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'Die API ist nicht erreichbar. Bitte pruefen, ob Docker und das Backend laufen.';
      }

      if (error.status === 401 || error.status === 403) {
        return 'E-Mail oder Passwort ist nicht korrekt.';
      }

      return error.error?.message ?? `Login fehlgeschlagen (${error.status}).`;
    }

    return 'Login fehlgeschlagen.';
  }
}
