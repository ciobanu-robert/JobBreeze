import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ReportTargetType } from '../../../core/models/admin';
import {
  ReportDraft,
  ReportReason,
} from '../../../core/models/report';
import { LanguageService } from '../../../core/services/language.service';
import { Dialog } from '../dialog/dialog';

export interface ReportTarget {
  title: string;
  subtitle: string;
}

const REASONS: ReportReason[] = [
  'spam',
  'fraud',
  'inaccurate',
  'offensive',
  'harassment',
  'other',
];

const DETAILS_MAX_LENGTH = 500;

const TEXT_SUFFIX: Record<ReportTargetType, string> = {
  job: '',
  candidate: 'Candidate',
  conversation: 'Conversation',
};

@Component({
  selector: 'app-report-dialog',
  imports: [Dialog],
  styleUrl: './report-dialog.scss',
  templateUrl: './report-dialog.html',
})
export class ReportDialog {
  readonly open = input(false);
  readonly kind = input<ReportTargetType>('job');
  readonly target = input<ReportTarget | null>(null);
  readonly closed = output<void>();
  readonly submitted = output<ReportDraft>();

  protected readonly language = inject(LanguageService);
  protected readonly reasons = REASONS;
  protected readonly detailsMaxLength = DETAILS_MAX_LENGTH;

  protected readonly reason = signal<ReportReason | ''>('');
  protected readonly details = signal('');
  protected readonly sent = signal(false);

  protected readonly suffix = computed(
    () => TEXT_SUFFIX[this.kind()],
  );
  protected readonly subheading = computed(() => {
    const target = this.target();
    return !this.sent() && target
      ? `${target.title} · ${target.subtitle}`
      : '';
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        this.reason.set('');
        this.details.set('');
        this.sent.set(false);
      }
    });
  }

  protected submit(): void {
    const reason = this.reason();
    if (!this.target() || !reason) {
      return;
    }
    this.submitted.emit({
      reason,
      details: this.details().trim(),
    });
    this.sent.set(true);
  }
}
