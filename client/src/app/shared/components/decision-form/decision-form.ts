import {
  Component,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-decision-form',
  styleUrl: './decision-form.scss',
  templateUrl: './decision-form.html',
})
export class DecisionForm {
  readonly heading = input('');
  readonly hint = input('');
  readonly notePlaceholder = input('');
  readonly confirmLabel = input('');
  readonly danger = input(false);
  readonly disabled = input(false);
  readonly note = model('');
  readonly confirmed = output<string>();
  readonly cancelled = output<void>();

  protected readonly language = inject(LanguageService);
}
