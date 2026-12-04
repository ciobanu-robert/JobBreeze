import {
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-wizard',
  styleUrl: './wizard.scss',
  templateUrl: './wizard.html',
})
export class Wizard {
  readonly steps = input.required<string[]>();
  readonly step = input.required<number>();
  readonly canContinue = input(true);
  readonly canSkip = input(false);
  readonly back = output<void>();
  readonly next = output<void>();
  readonly skip = output<void>();

  protected readonly language = inject(LanguageService);
  protected readonly isLast = computed(
    () => this.step() === this.steps().length - 1,
  );
}
