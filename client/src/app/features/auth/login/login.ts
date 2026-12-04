import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  SessionService,
  UserRole,
} from '../../../core/services/session.service';
import { LanguageService } from '../../../core/services/language.service';
import { PasswordField } from '../../../shared/components/password-field/password-field';
import { AuthLayout } from '../auth-layout/auth-layout';
import { SocialLoginButtons } from '../social-login-buttons/social-login-buttons';

const ROLES: { value: UserRole; labelKey: string }[] = [
  { value: 'seeker', labelKey: 'auth.demoRoleSeeker' },
  { value: 'company', labelKey: 'auth.demoRoleCompany' },
  { value: 'admin', labelKey: 'auth.roleAdmin' },
];

@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    AuthLayout,
    SocialLoginButtons,
    PasswordField,
  ],
  styleUrl: '../auth-forms.scss',
  templateUrl: './login.html',
})
export class Login {
  protected readonly language = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly session = inject(SessionService);

  protected readonly roles = ROLES;
  protected readonly role = signal<UserRole>(
    this.session.role(),
  );

  protected selectRole(role: UserRole): void {
    if (role === 'admin') {
      this.session.setRole('admin');
      this.router.navigateByUrl('/admin');
      return;
    }
    this.role.set(role);
  }

  protected signIn(): void {
    this.session.setRole(this.role());
    this.router.navigateByUrl(
      this.role() === 'admin' ? '/admin' : '/browse',
    );
  }
}
