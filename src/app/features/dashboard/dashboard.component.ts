import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { ChildrenService } from '../../core/children.service';
import { OrganizationsService } from '../../core/organizations.service';
import { UsersService } from '../../core/users.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly children = inject(ChildrenService);
  private readonly organizations = inject(OrganizationsService);
  private readonly users = inject(UsersService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly childCount = signal(0);
  readonly organizationCount = signal(0);
  readonly userCount = signal(0);

  constructor() {
    this.loadOverview();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  private loadOverview(): void {
    forkJoin({
      children: this.children.getAll(),
      organizations: this.organizations.getAll(),
      users: this.users.getAll(),
    }).subscribe({
      next: ({ children, organizations, users }) => {
        this.childCount.set(children.length);
        this.organizationCount.set(organizations.length);
        this.userCount.set(users.length);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Dashboard-Daten konnten nicht geladen werden.');
        this.loading.set(false);
      },
    });
  }
}
