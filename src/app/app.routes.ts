import { Routes } from '@angular/router';
import { Home } from './pages/auth/home/home';
import { ForgotPassword } from './pages/auth/forgot-password/forgot-password';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { ResetPassword } from './pages/auth/reset-password/reset-password';
import { Browse } from './pages/browse/browse';
import { Applications } from './pages/applications/applications';
import { Messages } from './pages/messages/messages';
import { Jobby } from './pages/jobby/jobby';
import { Terms } from './pages/legal/terms/terms';
import { Privacy } from './pages/legal/privacy/privacy';
import { Contact } from './pages/contact/contact';
import { Profile } from './pages/profile/profile';
import { Settings } from './pages/settings/settings';
import { Onboarding } from './pages/onboarding/onboarding';
import { CompanyOnboarding } from './pages/onboarding/company/company-onboarding';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'onboarding', component: Onboarding },
  {
    path: 'onboarding/company',
    component: CompanyOnboarding,
  },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'reset-password', component: ResetPassword },
  { path: 'browse', component: Browse },
  { path: 'applications', component: Applications },
  { path: 'messages', component: Messages },
  { path: 'jobby', component: Jobby },
  { path: 'profile', component: Profile },
  { path: 'settings', component: Settings },
  { path: 'terms', component: Terms },
  { path: 'privacy', component: Privacy },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' },
];
