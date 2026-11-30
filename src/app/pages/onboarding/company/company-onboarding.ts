import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { ProfileCompanyTab } from '../../../components/profile-company-tab/profile-company-tab';
import { SkillsInput } from '../../../components/skills-input/skills-input';
import {
  CompanyProfile,
  CompanyRecruiter,
  CompanyVerification,
  CompanyWorkModel,
} from '../../../models/company';
import { CompanyProfileService } from '../../../services/company-profile.service';
import { CompanyTeamService } from '../../../services/company-team.service';
import {
  CompanyVerificationService,
  VerificationError,
} from '../../../services/company-verification.service';
import { LanguageService } from '../../../services/language.service';
import { SessionService } from '../../../services/session.service';
import {
  industryFromCaen,
  isValidCui,
  normalizeCui,
} from '../../../utils/cui';

const STEP_TITLES = [
  'companyOnboarding.verifyTitle',
  'companyOnboarding.profileTitle',
  'companyOnboarding.recruiterTitle',
  'companyOnboarding.cultureTitle',
];
const VERIFY_STEP = 0;
const PROFILE_STEP = 1;
const RECRUITER_STEP = 2;

const WORK_MODELS: CompanyWorkModel[] = [
  'On-site',
  'Hybrid',
  'Remote',
];

const FREE_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'yahoo.ro',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
  'aol.com',
  'gmx.com',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type EmailCheck = 'match' | 'free' | 'other' | null;

const EMPTY_COMPANY: CompanyProfile = {
  name: '',
  industry: '',
  location: '',
  size: '',
  founded: '',
  about: '',
  links: { linkedin: '', website: '' },
  recruiter: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
  },
  workModel: 'Hybrid',
  perks: [],
};

function domainOf(value: string): string {
  try {
    const url = value.includes('://')
      ? value
      : `https://${value}`;
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

@Component({
  selector: 'app-company-onboarding',
  imports: [ProfileCompanyTab, SkillsInput],
  styleUrls: [
    '../onboarding.scss',
    './company-onboarding.scss',
  ],
  templateUrl: './company-onboarding.html',
})
export class CompanyOnboarding {
  protected readonly language = inject(LanguageService);
  private readonly companyService = inject(
    CompanyProfileService,
  );
  private readonly verificationService = inject(
    CompanyVerificationService,
  );
  private readonly teamService = inject(CompanyTeamService);
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly stepTitles = STEP_TITLES;
  protected readonly workModels = WORK_MODELS;

  protected readonly step = signal(0);
  protected readonly draft =
    signal<CompanyProfile>(EMPTY_COMPANY);

  protected readonly cui = signal('');
  protected readonly verifying = signal(false);
  protected readonly verifyError =
    signal<VerificationError | null>(null);
  protected readonly authorized = signal(false);

  protected readonly verification = computed(
    () => this.draft().verification ?? null,
  );
  protected readonly recruiter = computed(
    () => this.draft().recruiter ?? EMPTY_COMPANY.recruiter!,
  );

  protected readonly isActive = computed(
    () => this.verification()?.status === 'active',
  );

  protected readonly emailValid = computed(() =>
    EMAIL_PATTERN.test(this.recruiter().email.trim()),
  );

  protected readonly emailCheck = computed<EmailCheck>(
    () => {
      if (!this.emailValid()) {
        return null;
      }
      const emailDomain = this.recruiter()
        .email.split('@')[1]
        .toLowerCase();
      if (FREE_EMAIL_DOMAINS.includes(emailDomain)) {
        return 'free';
      }
      const siteDomain = domainOf(
        this.draft().links.website,
      ).toLowerCase();
      if (
        siteDomain &&
        (emailDomain === siteDomain ||
          emailDomain.endsWith(`.${siteDomain}`))
      ) {
        return 'match';
      }
      return 'other';
    },
  );

  protected readonly isLastStep = computed(
    () => this.step() === STEP_TITLES.length - 1,
  );

  protected readonly canContinue = computed(() => {
    switch (this.step()) {
      case VERIFY_STEP:
        return this.isActive();
      case PROFILE_STEP:
        return this.draft().name.trim().length > 0;
      case RECRUITER_STEP:
        return (
          this.recruiter().fullName.trim().length > 0 &&
          this.emailValid() &&
          this.authorized()
        );
      default:
        return true;
    }
  });

  protected setCui(event: Event): void {
    this.cui.set((event.target as HTMLInputElement).value);
    this.verifyError.set(null);
  }

  protected async verify(): Promise<void> {
    const cui = normalizeCui(this.cui());
    if (!isValidCui(cui)) {
      this.verifyError.set('invalid');
      return;
    }

    this.verifying.set(true);
    this.verifyError.set(null);
    const result = await this.verificationService.verify(cui);
    this.verifying.set(false);

    if (!result.ok) {
      this.verifyError.set(result.error);
      this.updateDraft({ verification: undefined });
      return;
    }
    this.applyVerification(result.company);
  }

  protected resetVerification(): void {
    this.updateDraft({ verification: undefined });
    this.cui.set('');
  }

  protected updateDraft(
    changes: Partial<CompanyProfile>,
  ): void {
    this.draft.update((current) => ({
      ...current,
      ...changes,
    }));
  }

  protected setRecruiterField(
    field: keyof CompanyRecruiter,
    event: Event,
  ): void {
    const value = (event.target as HTMLInputElement).value;
    this.updateDraft({
      recruiter: { ...this.recruiter(), [field]: value },
    });
  }

  protected setAuthorized(event: Event): void {
    this.authorized.set(
      (event.target as HTMLInputElement).checked,
    );
  }

  protected back(): void {
    this.step.update((step) => Math.max(0, step - 1));
  }

  protected next(): void {
    if (!this.canContinue()) {
      return;
    }
    if (this.isLastStep()) {
      this.finish();
      return;
    }
    this.step.update((step) => step + 1);
  }

  private applyVerification(
    company: CompanyVerification,
  ): void {
    this.draft.update((current) => ({
      ...current,
      verification: company,
      name: current.name || company.legalName,
      location: current.location || company.city,
      founded:
        current.founded || company.registeredAt.slice(0, 4),
      industry:
        current.industry || industryFromCaen(company.caenCode),
    }));
  }

  private finish(): void {
    // Only companies confirmed as active by ANAF can join.
    if (!this.isActive()) {
      this.step.set(VERIFY_STEP);
      return;
    }
    this.companyService.set(this.draft());
    this.teamService.startTeam(this.recruiter());
    this.session.setRole('company');
    this.router.navigateByUrl('/profile');
  }
}
