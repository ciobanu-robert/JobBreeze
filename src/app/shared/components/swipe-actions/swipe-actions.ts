import {
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { SwipeDirection } from '../job-swipe-card/job-swipe-card';

export type SwipeAction = SwipeDirection | 'undo' | 'flag';

@Component({
  selector: 'app-swipe-actions',
  styleUrl: './swipe-actions.scss',
  templateUrl: './swipe-actions.html',
  host: {
    '[class.static]': '!interactive()',
    '[attr.aria-hidden]': 'interactive() ? null : true',
  },
})
export class SwipeActions {
  readonly interactive = input(true);
  readonly direction = input<SwipeDirection | null>(null);
  readonly canUndo = input(false);
  readonly undoActive = input(false);
  readonly flagActive = input(false);
  readonly action = output<SwipeAction>();

  protected readonly language = inject(LanguageService);
}
