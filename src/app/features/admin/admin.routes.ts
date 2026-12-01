import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./dashboard/admin-dashboard').then(
        (m) => m.AdminDashboard,
      ),
  },
  {
    path: 'moderation',
    loadComponent: () =>
      import('./moderation/admin-moderation').then(
        (m) => m.AdminModeration,
      ),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./reports/admin-reports').then(
        (m) => m.AdminReports,
      ),
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./users/admin-users').then(
        (m) => m.AdminUsers,
      ),
  },
  {
    path: 'jobby',
    loadComponent: () =>
      import('./jobby/admin-jobby').then(
        (m) => m.AdminJobby,
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('../settings/settings').then(
        (m) => m.Settings,
      ),
  },
];
