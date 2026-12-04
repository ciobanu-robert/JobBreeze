import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { SessionService } from '../../../core/services/session.service';
import { PasswordField } from '../../../shared/components/password-field/password-field';
import { AuthLayout } from '../auth-layout/auth-layout';
import { SocialLoginButtons } from '../social-login-buttons/social-login-buttons';

type AccountType = 'seeker' | 'company';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    AuthLayout,
    SocialLoginButtons,
    PasswordField,
  ],
  styleUrl: '../auth-forms.scss',
  templateUrl: './register.html',
})
export class Register {
  protected readonly language = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly session = inject(SessionService);

  protected readonly types: AccountType[] = [
    'seeker',
    'company',
  ];
  protected readonly role = signal<AccountType>('seeker');

  protected createAccount(): void {
    if (this.role() === 'seeker') {
      this.session.setRole('seeker');
      this.router.navigateByUrl('/onboarding');
    } else {
      this.router.navigateByUrl('/onboarding/company');
    }
  }
}
