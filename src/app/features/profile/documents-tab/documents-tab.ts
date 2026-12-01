import {
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { CandidateProfile } from '../../../core/models/profile';
import { CvUpload } from '../cv-upload/cv-upload';
import { SectionHeader } from '../../../shared/components/section-header/section-header';

const COVER_LETTER_LIMIT = 2000;

@Component({
  selector: 'app-documents-tab',
  imports: [SectionHeader, CvUpload],
  styleUrl: './documents-tab.scss',
  templateUrl: './documents-tab.html',
})
export class DocumentsTab {
  protected readonly language = inject(LanguageService);

  readonly profile = input.required<CandidateProfile>();
  readonly changed = output<Partial<CandidateProfile>>();

  protected readonly coverLetterLimit = COVER_LETTER_LIMIT;

  protected setCoverLetter(event: Event): void {
    const value = (event.target as HTMLTextAreaElement)
      .value;
    this.changed.emit({ coverLetter: value });
  }
}
