import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import {
  CandidateProfile,
  PROFILE_ENTRY_SECTIONS,
  ProfileEntryKind,
} from '../../../core/models/profile';
import { CompanyProfile } from '../../../core/models/company';
import { Job } from '../../../core/models/job';
import { ChatAttachment } from '../../../core/models/conversation';
import { EntryCard } from '../entry-card/entry-card';
import { CardFact } from './card-facts';
import { AttachmentChip } from '../attachment-chip/attachment-chip';
import { DetailBlock } from './detail-block';

interface ProfileLink {
  label: string;
  url: string;
}

export type CardPart = 'front' | 'back';

const FRONT_KINDS: ProfileEntryKind[] = [
  'experience',
  'education',
];

const DEMO_CV_URL = '/demo/demo-cv.pdf';
const DEMO_CV_SIZE = 761;

@Component({
  selector: 'app-profile-details',
  imports: [
    NgTemplateOutlet,
    DetailBlock,
    EntryCard,
    AttachmentChip,
  ],
  styleUrl: './profile-details.scss',
  templateUrl: './profile-details.html',
})
export class ProfileDetails {
  protected readonly language = inject(LanguageService);

  readonly candidate = input<CandidateProfile>();
  readonly company = input<CompanyProfile>();
  readonly jobLocation = input('');
  readonly job = input<Job>();
  readonly part = input<CardPart>('back');
  readonly facts = input<CardFact[]>([]);
  readonly simple = input(false);

  protected readonly sections = computed(() =>
    PROFILE_ENTRY_SECTIONS.filter((section) =>
      FRONT_KINDS.includes(section.kind)
        ? this.part() === 'front'
        : this.part() === 'back',
    ),
  );

  protected readonly links = computed<ProfileLink[]>(() => {
    const links =
      this.candidate()?.links ?? this.company()?.links;
    if (!links) {
      return [];
    }
    const github = this.candidate()?.links.github ?? '';
    return [
      { label: 'LinkedIn', url: links.linkedin },
      { label: 'GitHub', url: github },
      { label: 'Website', url: links.website },
    ].filter((link) => link.url !== '');
  });

  protected readonly cv = computed<ChatAttachment | null>(
    () => {
      const fileName = this.candidate()?.cvFileName;
      if (!fileName) {
        return null;
      }
      return {
        id: fileName,
        name: fileName,
        size: DEMO_CV_SIZE,
        type: 'application/pdf',
        url: DEMO_CV_URL,
      };
    },
  );

  protected readonly showHeadquarters = computed(() => {
    const location = this.company()?.location ?? '';
    return (
      location !== '' &&
      location.toLowerCase() !==
        this.jobLocation().toLowerCase()
    );
  });
}
