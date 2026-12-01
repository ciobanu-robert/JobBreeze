import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { DashboardShell } from './layout/dashboard-shell/dashboard-shell';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(
        (m) => m.Login,
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then(
        (m) => m.Register,
      ),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./features/auth/forgot-password/forgot-password').then(
        (m) => m.ForgotPassword,
      ),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./features/auth/reset-password/reset-password').then(
        (m) => m.ResetPassword,
      ),
  },
  {
    path: 'onboarding',
    loadComponent: () =>
      import('./features/onboarding/seeker/seeker-onboarding').then(
        (m) => m.SeekerOnboarding,
      ),
  },
  {
    path: 'onboarding/company',
    loadComponent: () =>
      import('./features/onboarding/company/company-onboarding').then(
        (m) => m.CompanyOnboarding,
      ),
  },

  {
    path: '',
    component: DashboardShell,
    children: [
      {
        path: 'browse',
        loadComponent: () =>
          import('./features/browse/browse').then(
            (m) => m.Browse,
          ),
      },
      {
        path: 'applications',
        loadComponent: () =>
          import('./features/applications/applications').then(
            (m) => m.Applications,
          ),
      },
      {
        path: 'messages',
        loadComponent: () =>
          import('./features/messages/messages').then(
            (m) => m.Messages,
          ),
      },
      {
        path: 'jobby',
        loadComponent: () =>
          import('./features/jobby/jobby').then(
            (m) => m.Jobby,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile').then(
            (m) => m.Profile,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings').then(
            (m) => m.Settings,
          ),
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadChildren: () =>
          import('./features/admin/admin.routes').then(
            (m) => m.ADMIN_ROUTES,
          ),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
