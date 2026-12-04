import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompanyProfile } from '../../core/models/company';
import { Job } from '../../core/models/job';
import {
  CandidateProfile,
  ProfileTab,
} from '../../core/models/profile';
import { AdminService } from '../../core/services/admin.service';
import { CompanyProfileService } from '../../core/services/company-profile.service';
import { LanguageService } from '../../core/services/language.service';
import { ProfileService } from '../../core/services/profile.service';
import { SessionService } from '../../core/services/session.service';
import { PageLayout } from '../../shared/components/page-layout/page-layout';
import {
  domainOf,
  initials,
} from '../../shared/utils/text';
import { CareerTab } from './career-tab/career-tab';
import { CompanyTab } from './company-tab/company-tab';
import { DocumentsTab } from './documents-tab/documents-tab';
import { JobsTab } from './jobs-tab/jobs-tab';
import { PersonalTab } from './personal-tab/personal-tab';
import { TeamTab } from './team-tab/team-tab';

interface TabOption {
  key: ProfileTab;
  icon: string;
}

const SEEKER_TABS: TabOption[] = [
  { key: 'personal', icon: '/assets/jobs/user.svg' },
  { key: 'career', icon: '/assets/jobs/briefcase.svg' },
  { key: 'documents', icon: '/assets/ui/file-text.svg' },
];
const COMPANY_TABS: TabOption[] = [
  { key: 'company', icon: '/assets/jobs/building-2.svg' },
  { key: 'jobs', icon: '/assets/jobs/briefcase.svg' },
  { key: 'team', icon: '/assets/jobs/users.svg' },
];

const SAVED_NOTICE_MS = 3000;

@Component({
  selector: 'app-profile',
  imports: [
    RouterLink,
    PageLayout,
    PersonalTab,
    CareerTab,
    DocumentsTab,
    CompanyTab,
    JobsTab,
    TeamTab,
  ],
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  private readonly profileService = inject(ProfileService);
  private readonly companyService = inject(
    CompanyProfileService,
  );
  private readonly admin = inject(AdminService);

  protected readonly profile = this.profileService.profile;
  protected readonly company = this.companyService.profile;
  protected readonly companyJobs = this.companyService.jobs;
  protected readonly companyDomain = computed(() =>
    domainOf(this.company().links.website),
  );

  protected readonly tabs = computed(() =>
    this.session.isCompany() ? COMPANY_TABS : SEEKER_TABS,
  );
  protected readonly activeTab = linkedSignal<ProfileTab>(
    () => this.tabs()[0].key,
  );
  protected readonly initials = computed(() =>
    initials(
      this.session.isCompany()
        ? this.company().name
        : this.profile().fullName,
    ),
  );
  protected readonly saved = signal(false);
  private savedTimer?: ReturnType<typeof setTimeout>;

  protected updateProfile(
    changes: Partial<CandidateProfile>,
  ): void {
    this.profileService.update(changes);
  }

  protected updateCompany(
    changes: Partial<CompanyProfile>,
  ): void {
    this.companyService.update(changes);
  }

  protected setJobs(jobs: Job[]): void {
    this.companyService.setJobs(jobs);
  }

  protected submitJob(job: Job): void {
    const status = this.admin.submitJob(job, {
      submittedBy: this.session.userName(),
    });
    this.companyService.setJobModeration(job.id, status);
  }

  protected save(): void {
    this.saved.set(true);
    clearTimeout(this.savedTimer);
    this.savedTimer = setTimeout(
      () => this.saved.set(false),
      SAVED_NOTICE_MS,
    );
  }
}
