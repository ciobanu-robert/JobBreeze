import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  template: `
    <button
      class="icon-button"
      type="button"
      [attr.aria-label]="language.t('header.toggleTheme')"
      (click)="theme.toggleTheme()"
    >
      <span
        class="icon"
        [style.--icon]="
          theme.isDarkTheme()
            ? 'url(/assets/theme/sun.svg)'
            : 'url(/assets/theme/moon.svg)'
        "
      ></span>
    </button>
  `,
  styles: `
    .icon-button {
      color: var(--foreground);
    }

    .icon {
      width: 20px;
      height: 20px;
    }
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
  protected readonly language = inject(LanguageService);
}
