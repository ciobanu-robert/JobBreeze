import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  CandidateProfile,
  EMPTY_PROFILE,
} from '../../../core/models/profile';
import { LanguageService } from '../../../core/services/language.service';
import { ProfileService } from '../../../core/services/profile.service';
import { DEMO_PROFILE } from '../../../data/demo-profile';
import { CareerTab } from '../../profile/career-tab/career-tab';
import { CvUpload } from '../../profile/cv-upload/cv-upload';
import { PersonalTab } from '../../profile/personal-tab/personal-tab';
import { Wizard } from '../wizard/wizard';

const STEPS = [
  'onboarding.cvTitle',
  'onboarding.personalTitle',
  'onboarding.backgroundTitle',
  'onboarding.coverTitle',
];
const PERSONAL_STEP = 1;
const BACKGROUND_STEP = 2;
const EXTRACT_DELAY_MS = 1500;

@Component({
  selector: 'app-seeker-onboarding',
  imports: [Wizard, CvUpload, PersonalTab, CareerTab],
  styleUrl: './seeker-onboarding.scss',
  templateUrl: './seeker-onboarding.html',
})
export class SeekerOnboarding {
  protected readonly language = inject(LanguageService);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);

  protected readonly steps = STEPS;
  protected readonly backgroundStep = BACKGROUND_STEP;
  protected readonly step = signal(0);
  protected readonly draft =
    signal<CandidateProfile>(EMPTY_PROFILE);
  protected readonly extracting = signal(false);
  protected readonly extracted = signal(false);

  protected readonly canContinue = computed(
    () =>
      this.step() !== PERSONAL_STEP ||
      this.draft().fullName.trim().length > 0,
  );

  protected updateDraft(
    changes: Partial<CandidateProfile>,
  ): void {
    this.draft.update((current) => ({
      ...current,
      ...changes,
    }));
  }

  protected extractWithJobby(): void {
    this.extracting.set(true);
    setTimeout(() => {
      this.draft.update((current) => ({
        ...DEMO_PROFILE,
        cvFileName: current.cvFileName,
        coverLetter: current.coverLetter,
      }));
      this.extracting.set(false);
      this.extracted.set(true);
    }, EXTRACT_DELAY_MS);
  }

  protected back(): void {
    this.step.update((step) => Math.max(0, step - 1));
  }

  protected next(): void {
    if (!this.canContinue()) {
      return;
    }
    if (this.step() === STEPS.length - 1) {
      this.profileService.set(this.draft());
      this.router.navigateByUrl('/browse');
    } else {
      this.step.update((step) => step + 1);
    }
  }
}
