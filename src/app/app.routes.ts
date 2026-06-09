import { Routes } from '@angular/router';
import { ApiExplorerComponent } from './features/api-explorer/api-explorer.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LoginComponent } from './features/login/login.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    title: 'Dashboard',
  },
  {
    path: 'api-explorer',
    component: ApiExplorerComponent,
    canActivate: [authGuard],
    title: 'API Explorer',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
