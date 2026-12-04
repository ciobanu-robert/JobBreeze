import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { AuthLayout } from '../auth-layout/auth-layout';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink, AuthLayout],
  styleUrl: '../auth-forms.scss',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  protected readonly language = inject(LanguageService);
}
