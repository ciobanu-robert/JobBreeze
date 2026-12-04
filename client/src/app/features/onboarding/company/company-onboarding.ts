import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  CompanyProfile,
  CompanyRecruiter,
  CompanyVerification,
  CompanyWorkModel,
  EMPTY_COMPANY,
} from '../../../core/models/company';
import { CompanyProfileService } from '../../../core/services/company-profile.service';
import { CompanyTeamService } from '../../../core/services/company-team.service';
import {
  CompanyVerificationService,
  VerificationError,
} from '../../../core/services/company-verification.service';
import { LanguageService } from '../../../core/services/language.service';
import { SessionService } from '../../../core/services/session.service';
import { TagInput } from '../../../shared/components/tag-input/tag-input';
import {
  industryFromCaen,
  isValidCui,
  normalizeCui,
} from '../../../shared/utils/cui';
import {
  domainOf,
  isEmail,
} from '../../../shared/utils/text';
import { CompanyTab } from '../../profile/company-tab/company-tab';
import { Wizard } from '../wizard/wizard';

const STEPS = [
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

type EmailCheck = 'match' | 'free' | 'other' | null;

@Component({
  selector: 'app-company-onboarding',
  imports: [Wizard, CompanyTab, TagInput],
  styleUrl: './company-onboarding.scss',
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

  protected readonly steps = STEPS;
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
  protected readonly isActive = computed(
    () => this.verification()?.status === 'active',
  );
  protected readonly recruiter = computed(
    () =>
      this.draft().recruiter ?? EMPTY_COMPANY.recruiter!,
  );

  protected readonly emailCheck = computed<EmailCheck>(
    () => {
      const email = this.recruiter().email;
      if (!isEmail(email)) {
        return null;
      }
      const emailDomain = email
        .trim()
        .split('@')[1]
        .toLowerCase();
      if (FREE_EMAIL_DOMAINS.includes(emailDomain)) {
        return 'free';
      }
      const siteDomain = domainOf(
        this.draft().links.website,
      );
      return siteDomain &&
        (emailDomain === siteDomain ||
          emailDomain.endsWith(`.${siteDomain}`))
        ? 'match'
        : 'other';
    },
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
          isEmail(this.recruiter().email) &&
          this.authorized()
        );
      default:
        return true;
    }
  });

  protected setCui(value: string): void {
    this.cui.set(value);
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
    const result =
      await this.verificationService.verify(cui);
    this.verifying.set(false);

    if (result.ok) {
      this.applyVerification(result.company);
    } else {
      this.verifyError.set(result.error);
      this.updateDraft({ verification: undefined });
    }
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

  protected setRecruiter(
    field: keyof CompanyRecruiter,
    value: string,
  ): void {
    this.updateDraft({
      recruiter: { ...this.recruiter(), [field]: value },
    });
  }

  protected back(): void {
    this.step.update((step) => Math.max(0, step - 1));
  }

  protected next(): void {
    if (!this.canContinue()) {
      return;
    }
    if (this.step() === STEPS.length - 1) {
      this.finish();
    } else {
      this.step.update((step) => step + 1);
    }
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
        current.industry ||
        industryFromCaen(company.caenCode),
    }));
  }

  private finish(): void {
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
