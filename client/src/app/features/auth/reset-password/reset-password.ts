import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { PasswordField } from '../../../shared/components/password-field/password-field';
import { AuthLayout } from '../auth-layout/auth-layout';

@Component({
  selector: 'app-reset-password',
  imports: [RouterLink, AuthLayout, PasswordField],
  styleUrl: '../auth-forms.scss',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  protected readonly language = inject(LanguageService);
}
