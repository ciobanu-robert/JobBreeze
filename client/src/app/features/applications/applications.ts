import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  Application,
  ApplicationStatus,
} from '../../core/models/application';
import {
  FilterOption,
  FilterTabs,
} from '../../shared/components/filter-tabs/filter-tabs';
import { PageLayout } from '../../shared/components/page-layout/page-layout';
import { ApplicationCard } from './application-card/application-card';
import { SavedCard } from './saved-card/saved-card';
import { ConversationService } from '../../core/services/conversation.service';
import { LanguageService } from '../../core/services/language.service';
import { SessionService } from '../../core/services/session.service';
import { CandidateService } from '../../core/services/candidate.service';
import { JobService } from '../../core/services/job.service';
import { Job } from '../../core/models/job';
import { JobDetailsDialog } from '../../shared/components/job-details-dialog/job-details-dialog';
import {
  candidateToApplication,
  candidateToJob,
} from '../../shared/utils/candidate-mappers';

type View = 'list' | 'saved';

interface SavedItem {
  id: string;
  title: string;
  meta: string;
  savedAt: string;
}

interface Stat {
  labelKey: string;
  value: number;
}

@Component({
  selector: 'app-applications',
  imports: [
    PageLayout,
    FilterTabs,
    ApplicationCard,
    SavedCard,
    JobDetailsDialog,
  ],
  styleUrl: './applications.scss',
  templateUrl: './applications.html',
})
export class Applications {
  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  private readonly candidateService = inject(
    CandidateService,
  );
  private readonly jobService = inject(JobService);
  private readonly chats = inject(ConversationService);
  private readonly router = inject(Router);

  private readonly seekerApplications =
    this.jobService.applications;

  protected readonly view = signal<View>('list');
  protected readonly details = signal<{
    job: Job;
    saved: SavedItem | null;
  } | null>(null);

  protected readonly savedItems = computed<SavedItem[]>(
    () =>
      this.session.isCompany()
        ? this.candidateService
            .saved()
            .map(({ candidate, savedAt }) => ({
              id: candidate.id,
              title: candidate.name,
              meta: `${candidate.jobTitle} · ${candidate.location}`,
              savedAt,
            }))
        : this.jobService
            .savedJobs()
            .map(({ job, savedAt }) => ({
              id: job.id,
              title: job.title,
              meta: `${job.company} · ${job.location}`,
              savedAt,
            })),
  );

  protected readonly viewOptions = computed<
    FilterOption<View>[]
  >(() => [
    {
      value: 'list',
      label: this.language.t(
        this.session.isCompany()
          ? 'saved.tabShortlisted'
          : 'saved.tabApplications',
      ),
      count: this.applications().length,
    },
    {
      value: 'saved',
      label: this.language.t('saved.tab'),
      count: this.savedItems().length,
    },
  ]);

  protected readonly actionLabel = computed(() =>
    this.language.t(
      this.session.isCompany()
        ? 'saved.shortlist'
        : 'saved.apply',
    ),
  );

  protected readonly applications = computed(() =>
    this.session.isCompany()
      ? this.candidateService
          .shortlisted()
          .map(candidateToApplication)
      : this.seekerApplications(),
  );

  protected readonly titleKey = computed(() =>
    this.session.isCompany()
      ? 'shortlisted.title'
      : 'applications.title',
  );

  protected readonly emptyKey = computed(() =>
    this.session.isCompany()
      ? 'shortlisted.emptyTitle'
      : 'applications.emptyTitle',
  );

  protected readonly savedEmptyKey = computed(() =>
    this.session.isCompany()
      ? 'saved.emptyCandidates'
      : 'saved.emptyJobs',
  );

  protected readonly stats = computed<Stat[]>(() =>
    this.session.isCompany()
      ? this.companyStats()
      : this.seekerStats(),
  );

  protected detailsFor(id: string): Job | null {
    if (this.session.isCompany()) {
      const candidate = this.candidateService
        .candidates()
        .find((item) => item.id === id);
      return candidate
        ? candidateToJob(
            candidate,
            this.language.t('candidates.yearsExperience'),
          )
        : null;
    }
    return (
      this.jobService.find(id.replace(/^app-/, '')) ?? null
    );
  }

  protected showDetails(
    id: string,
    saved: SavedItem | null = null,
  ): void {
    const job = this.detailsFor(id);
    if (job) {
      this.details.set({ job, saved });
    }
  }

  protected actFromDetails(): void {
    const saved = this.details()?.saved;
    if (saved) {
      this.act(saved);
    }
    this.details.set(null);
  }

  protected act(item: SavedItem): void {
    if (this.session.isCompany()) {
      this.candidateService.shortlist(item.id);
      return;
    }
    const job = this.jobService.find(item.id);
    if (job) {
      this.jobService.apply(job);
    }
  }

  protected removeSaved(item: SavedItem): void {
    if (this.session.isCompany()) {
      this.candidateService.unsave(item.id);
    } else {
      this.jobService.unsave(item.id);
    }
  }

  protected openChat(application: Application): void {
    const partner = this.session.isCompany()
      ? {
          ...application,
          title: application.company,
          company: application.title,
        }
      : application;
    const chat = this.chats.openForApplication(partner);
    this.router.navigate(['/messages'], {
      queryParams: { chat },
    });
  }

  private seekerStats(): Stat[] {
    const list = this.seekerApplications();
    const count = (status: ApplicationStatus) =>
      list.filter((item) => item.status === status).length;

    return [
      {
        labelKey: 'applications.statTotal',
        value: list.length,
      },
      {
        labelKey: 'applications.statPending',
        value: count('pending'),
      },
      {
        labelKey: 'applications.statShortlisted',
        value: count('shortlisted'),
      },
      {
        labelKey: 'applications.statAccepted',
        value: count('accepted'),
      },
    ];
  }

  private companyStats(): Stat[] {
    const candidates = this.candidateService.candidates();
    const shortlisted = this.candidateService.shortlisted();
    const count = (status: string) =>
      candidates.filter((c) => c.status === status).length;

    return [
      {
        labelKey: 'shortlisted.statShortlisted',
        value: shortlisted.length,
      },
      {
        labelKey: 'shortlisted.statJobs',
        value: new Set(shortlisted.map((c) => c.jobTitle))
          .size,
      },
      {
        labelKey: 'shortlisted.statPending',
        value: count('pending'),
      },
      {
        labelKey: 'shortlisted.statRejected',
        value: count('rejected'),
      },
    ];
  }
}
