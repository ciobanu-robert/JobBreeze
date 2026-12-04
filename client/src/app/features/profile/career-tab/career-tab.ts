import {
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  CandidateProfile,
  PROFILE_ENTRY_SECTIONS,
  ProfileEntry,
  ProfileEntryKind,
} from '../../../core/models/profile';
import { LanguageService } from '../../../core/services/language.service';
import { EntryCard } from '../../../shared/components/entry-card/entry-card';
import { SectionHeader } from '../../../shared/components/section-header/section-header';
import { TagInput } from '../../../shared/components/tag-input/tag-input';

@Component({
  selector: 'app-career-tab',
  imports: [SectionHeader, EntryCard, TagInput],
  styleUrl: './career-tab.scss',
  templateUrl: './career-tab.html',
})
export class CareerTab {
  protected readonly language = inject(LanguageService);

  readonly profile = input.required<CandidateProfile>();
  readonly changed = output<Partial<CandidateProfile>>();

  protected readonly sections = PROFILE_ENTRY_SECTIONS;
  protected readonly editingId = signal<string | null>(
    null,
  );

  protected addEntry(kind: ProfileEntryKind): void {
    const entry: ProfileEntry = {
      id: `${kind}-${Date.now()}`,
      title: '',
      subtitle: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    this.changed.emit({
      [kind]: [entry, ...this.profile()[kind]],
    });
    this.editingId.set(entry.id);
  }

  protected saveEntry(
    kind: ProfileEntryKind,
    updated: ProfileEntry,
  ): void {
    this.changed.emit({
      [kind]: this.profile()[kind].map((entry) =>
        entry.id === updated.id ? updated : entry,
      ),
    });
    this.editingId.set(null);
  }

  protected removeEntry(
    kind: ProfileEntryKind,
    id: string,
  ): void {
    this.changed.emit({
      [kind]: this.profile()[kind].filter(
        (entry) => entry.id !== id,
      ),
    });
    if (this.editingId() === id) {
      this.editingId.set(null);
    }
  }

  protected cancelEdit(
    kind: ProfileEntryKind,
    entry: ProfileEntry,
  ): void {
    if (!entry.title) {
      this.removeEntry(kind, entry.id);
    }
    this.editingId.set(null);
  }

  protected setSkills(skills: string[]): void {
    this.changed.emit({ skills });
  }

  protected setLanguages(languages: string[]): void {
    this.changed.emit({ languages });
  }
}
