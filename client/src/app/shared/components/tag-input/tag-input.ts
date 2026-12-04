import {
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-tag-input',
  styleUrl: './tag-input.scss',
  templateUrl: './tag-input.html',
})
export class TagInput {
  readonly tags = input.required<string[]>();
  readonly placeholderKey = input(
    'profile.skillPlaceholder',
  );
  readonly addLabelKey = input('profile.addSkill');
  readonly changed = output<string[]>();

  protected readonly language = inject(LanguageService);
  protected readonly draft = signal('');

  protected add(): void {
    const tag = this.draft().trim();
    if (!tag) {
      return;
    }
    const exists = this.tags().some(
      (item) => item.toLowerCase() === tag.toLowerCase(),
    );
    if (!exists) {
      this.changed.emit([...this.tags(), tag]);
    }
    this.draft.set('');
  }

  protected remove(tag: string): void {
    this.changed.emit(
      this.tags().filter((item) => item !== tag),
    );
  }
}
