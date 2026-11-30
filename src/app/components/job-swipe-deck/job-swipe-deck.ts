import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import {
  JobSwipeCard,
  SwipeDirection,
} from '../job-swipe-card/job-swipe-card';
import { ReportJobDialog } from '../report-job-dialog/report-job-dialog';
import { LanguageService } from '../../services/language.service';
import { ThemeService } from '../../services/theme.service';
import { Job } from '../../models/job';
import { ReportDraft } from '../../models/job-report';
import { AdminService } from '../../services/admin.service';
import { SessionService } from '../../services/session.service';
import { DEMO_JOBS } from './demo-jobs';

export interface SwipeEvent {
  id: string;
  direction: SwipeDirection;
}

@Component({
  imports: [JobSwipeCard, ReportJobDialog],
  selector: 'app-job-swipe-deck',
  styleUrl: './job-swipe-deck.scss',
  templateUrl: './job-swipe-deck.html',
})
export class JobSwipeDeck {
  readonly jobs = input<Job[] | null>(null);
  readonly emptyTitleKey = input('browse.emptyTitle');
  readonly swiped = output<SwipeEvent>();
  readonly undone = output<string>();

  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);

  private readonly allJobs = computed<Job[]>(
    () => this.jobs() ?? DEMO_JOBS,
  );

  protected readonly deckIndex = signal(0);
  protected readonly visibleJobs = computed(() =>
    this.allJobs().slice(
      this.deckIndex(),
      this.deckIndex() + 3,
    ),
  );
  protected readonly isEmpty = computed(
    () => this.deckIndex() >= this.allJobs().length,
  );

  private readonly lastSwipe =
    signal<SwipeDirection | null>(null);
  protected readonly canUndo = computed(
    () => this.lastSwipe() !== null,
  );
  private readonly restored = signal<{
    jobId: string;
    direction: SwipeDirection;
  } | null>(null);

  private readonly cards = viewChildren(JobSwipeCard);
  protected readonly topCard = computed(
    () => this.cards()[0],
  );

  protected readonly currentJob = computed(
    () => this.visibleJobs()[0] ?? null,
  );
  protected readonly isReportOpen = signal(false);
  protected readonly reportTarget = computed(() => {
    const job = this.currentJob();
    return job ? { title: job.title, subtitle: job.company } : null;
  });
  private readonly admin = inject(AdminService);
  protected readonly session = inject(SessionService);
  private reportSent = false;

  constructor() {
    effect(() => {
      this.allJobs();
      this.deckIndex.set(0);
      this.lastSwipe.set(null);
    });
  }

  protected onSwiped(direction: SwipeDirection): void {
    const job = this.allJobs()[this.deckIndex()];
    this.swiped.emit({ id: job.id, direction });
    this.lastSwipe.set(direction);
    this.restored.set(null);
    this.deckIndex.update((i) => i + 1);
  }

  protected undo(): void {
    const direction = this.lastSwipe();
    if (
      !direction ||
      this.cards().some((card) => card.exiting())
    ) {
      return;
    }
    const index = this.deckIndex() - 1;
    this.undone.emit(this.allJobs()[index].id);
    this.lastSwipe.set(null);
    this.restored.set({
      jobId: this.allJobs()[index].id,
      direction,
    });
    this.deckIndex.set(index);
  }

  protected enterFrom(job: Job): SwipeDirection | null {
    const restored = this.restored();
    return restored?.jobId === job.id
      ? restored.direction
      : null;
  }

  protected refresh(): void {
    this.deckIndex.set(0);
    this.lastSwipe.set(null);
  }

  protected openReport(): void {
    if (this.currentJob()) {
      this.isReportOpen.set(true);
    }
  }

  protected onReportSubmitted(report: ReportDraft): void {
    const job = this.currentJob();
    if (job) {
      const company = this.session.isCompany();
      this.admin.addReport({
        targetType: company ? 'candidate' : 'job',
        targetId: job.id,
        targetTitle: job.title,
        targetSubtitle: job.company,
        // Candidates own their profile, companies own their jobs.
        ownerId: this.admin.userIdByName(
          company ? job.title : job.company,
        ),
        reason: report.reason,
        details: report.details,
        reporterName: company
          ? this.session.companyName
          : this.session.userName(),
        evidence: { kind: 'listing', job },
      });
    }
    this.reportSent = true;
  }

  protected onReportClosed(): void {
    this.isReportOpen.set(false);

    if (this.reportSent) {
      this.reportSent = false;
      this.topCard()?.triggerSwipe('reject');
    }
  }
}
