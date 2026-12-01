import {
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-password-field',
  styleUrl: './password-field.scss',
  template: `
    <input
      class="input"
      [id]="fieldId()"
      [type]="visible() ? 'text' : 'password'"
      [autocomplete]="autocomplete()"
    />
    <button
      class="icon-button toggle"
      type="button"
      [attr.aria-label]="
        language.t(
          visible()
            ? 'auth.hidePassword'
            : 'auth.showPassword'
        )
      "
      (click)="visible.set(!visible())"
    >
      <span
        class="icon"
        [style.--icon]="
          visible()
            ? 'url(/assets/ui/eye-off.svg)'
            : 'url(/assets/ui/eye.svg)'
        "
      ></span>
    </button>
  `,
})
export class PasswordField {
  readonly fieldId = input.required<string>();
  readonly autocomplete = input('current-password');

  protected readonly language = inject(LanguageService);
  protected readonly visible = signal(false);
}
