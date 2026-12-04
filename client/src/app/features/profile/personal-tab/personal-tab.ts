import {
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import {
  CandidateProfile,
  ProfileLinks,
} from '../../../core/models/profile';
import { SectionHeader } from '../../../shared/components/section-header/section-header';

type TextField =
  'fullName' | 'headline' | 'location' | 'phone' | 'about';

@Component({
  selector: 'app-personal-tab',
  imports: [SectionHeader],
  styleUrl: './personal-tab.scss',
  templateUrl: './personal-tab.html',
})
export class PersonalTab {
  protected readonly language = inject(LanguageService);

  readonly profile = input.required<CandidateProfile>();
  readonly changed = output<Partial<CandidateProfile>>();

  protected setField(field: TextField, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.changed.emit({ [field]: value });
  }

  protected setYears(event: Event): void {
    const value = Number(
      (event.target as HTMLInputElement).value,
    );
    this.changed.emit({
      yearsOfExperience: Math.max(0, value || 0),
    });
  }

  protected setLink(
    link: keyof ProfileLinks,
    event: Event,
  ): void {
    const value = (event.target as HTMLInputElement).value;
    this.changed.emit({
      links: {
        ...this.profile().links,
        [link]: value,
      },
    });
  }
}
