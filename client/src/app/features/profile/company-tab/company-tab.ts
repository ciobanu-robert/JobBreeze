import {
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import {
  CompanyLinks,
  CompanyProfile,
} from '../../../core/models/company';
import { SectionHeader } from '../../../shared/components/section-header/section-header';

type TextField =
  | 'name'
  | 'industry'
  | 'location'
  | 'size'
  | 'founded'
  | 'about';

@Component({
  selector: 'app-company-tab',
  imports: [SectionHeader],
  styleUrl: './company-tab.scss',
  templateUrl: './company-tab.html',
})
export class CompanyTab {
  protected readonly language = inject(LanguageService);

  readonly profile = input.required<CompanyProfile>();
  readonly changed = output<Partial<CompanyProfile>>();

  protected setField(field: TextField, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.changed.emit({ [field]: value });
  }

  protected setLink(
    link: keyof CompanyLinks,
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
