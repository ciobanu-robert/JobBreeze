import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { PageShell } from '../../../layout/page-shell/page-shell';

@Component({
  selector: 'app-auth-layout',
  imports: [PageShell],
  styleUrl: './auth-layout.scss',
  template: `
    <app-page-shell>
      <main>
        <section class="auth-card">
          <h1>{{ language.t(titleKey()) }}</h1>
          <p class="subtitle">
            {{ language.t(subtitleKey()) }}
          </p>
          <ng-content></ng-content>
        </section>
      </main>
    </app-page-shell>
  `,
})
export class AuthLayout {
  readonly titleKey = input.required<string>();
  readonly subtitleKey = input.required<string>();

  protected readonly language = inject(LanguageService);
}
