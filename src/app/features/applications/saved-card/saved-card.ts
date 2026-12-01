import {
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-saved-card',
  styleUrls: [
    '../application-card/application-card.scss',
    './saved-card.scss',
  ],
  templateUrl: './saved-card.html',
})
export class SavedCard {
  readonly title = input.required<string>();
  readonly meta = input.required<string>();
  readonly savedAt = input.required<string>();
  readonly actionLabel = input.required<string>();
  readonly action = output<void>();
  readonly remove = output<void>();
  readonly view = output<void>();

  protected readonly language = inject(LanguageService);
  protected readonly savedDate = computed(() =>
    this.language.shortDate(this.savedAt()),
  );
}
