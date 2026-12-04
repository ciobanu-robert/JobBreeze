import {
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-section-header',
  styleUrl: './section-header.scss',
  templateUrl: './section-header.html',
})
export class SectionHeader {
  protected readonly language = inject(LanguageService);

  readonly icon = input.required<string>();
  readonly titleKey = input.required<string>();
  readonly count = input<number | null>(null);
  readonly addable = input(false);
  readonly add = output<void>();
  readonly hintKey = input<string | null>(null);
  readonly danger = input(false);
}
