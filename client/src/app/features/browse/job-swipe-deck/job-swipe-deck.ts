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
import { Job } from '../../../core/models/job';
import { ReportDraft } from '../../../core/models/report';
import { AdminService } from '../../../core/services/admin.service';
import { LanguageService } from '../../../core/services/language.service';
import { SessionService } from '../../../core/services/session.service';
import {
  JobSwipeCard,
  SwipeDirection,
} from '../../../shared/components/job-swipe-card/job-swipe-card';
import { ReportDialog } from '../../../shared/components/report-dialog/report-dialog';
import {
  SwipeAction,
  SwipeActions,
} from '../../../shared/components/swipe-actions/swipe-actions';

export interface SwipeEvent {
  id: string;
  direction: SwipeDirection;
}

const VISIBLE_CARDS = 3;

@Component({
  selector: 'app-job-swipe-deck',
  imports: [JobSwipeCard, SwipeActions, ReportDialog],
  styleUrl: './job-swipe-deck.scss',
  templateUrl: './job-swipe-deck.html',
})
export class JobSwipeDeck {
  readonly jobs = input.required<Job[]>();
  readonly emptyTitleKey = input('browse.emptyTitle');
  readonly swiped = output<SwipeEvent>();
  readonly undone = output<SwipeEvent>();

  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  private readonly admin = inject(AdminService);

  protected readonly deckIndex = signal(0);
  protected readonly visibleJobs = computed(() =>
    this.jobs().slice(
      this.deckIndex(),
      this.deckIndex() + VISIBLE_CARDS,
    ),
  );
  protected readonly isEmpty = computed(
    () => this.deckIndex() >= this.jobs().length,
  );
  protected readonly currentJob = computed(
    () => this.visibleJobs()[0] ?? null,
  );

  private readonly lastSwipe =
    signal<SwipeDirection | null>(null);
  protected readonly canUndo = computed(
    () => this.lastSwipe() !== null,
  );
  private readonly restored = signal<SwipeEvent | null>(
    null,
  );

  private readonly cards = viewChildren(JobSwipeCard);
  private readonly topCard = computed(
    () => this.cards()[0],
  );

  protected readonly isReportOpen = signal(false);
  protected readonly reportTarget = computed(() => {
    const job = this.currentJob();
    return job
      ? { title: job.title, subtitle: job.company }
      : null;
  });
  private reportSent = false;

  constructor() {
    effect(() => {
      this.jobs();
      this.reset();
    });
  }

  protected onAction(
    action: SwipeAction,
    card: JobSwipeCard,
  ): void {
    switch (action) {
      case 'undo':
        this.undo();
        break;
      case 'flag':
        this.isReportOpen.set(true);
        break;
      default:
        card.triggerSwipe(action);
    }
  }

  protected onSwiped(direction: SwipeDirection): void {
    const job = this.jobs()[this.deckIndex()];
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
    const id = this.jobs()[index].id;
    this.undone.emit({ id, direction });
    this.lastSwipe.set(null);
    this.restored.set({ id, direction });
    this.deckIndex.set(index);
  }

  protected enterFrom(job: Job): SwipeDirection | null {
    const restored = this.restored();
    return restored?.id === job.id
      ? restored.direction
      : null;
  }

  protected reset(): void {
    this.deckIndex.set(0);
    this.lastSwipe.set(null);
  }

  protected onReportSubmitted(report: ReportDraft): void {
    const job = this.currentJob();
    if (!job) {
      return;
    }
    const company = this.session.isCompany();
    this.admin.addReport({
      targetType: company ? 'candidate' : 'job',
      targetId: job.id,
      targetTitle: job.title,
      targetSubtitle: job.company,
      ownerId: this.admin.userIdByName(
        company ? job.title : job.company,
      ),
      reason: report.reason,
      details: report.details,
      reporterName: this.session.displayName(),
      evidence: { kind: 'listing', job },
    });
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
