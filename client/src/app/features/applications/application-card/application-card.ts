import {
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { Application } from '../../../core/models/application';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-application-card',
  styleUrl: './application-card.scss',
  templateUrl: './application-card.html',
})
export class ApplicationCard {
  readonly application = input.required<Application>();
  readonly openChat = output<void>();
  readonly canView = input(false);
  readonly view = output<void>();

  protected readonly language = inject(LanguageService);
  protected readonly appliedDate = computed(() =>
    this.language.shortDate(this.application().appliedAt),
  );
}
