import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ModerationItem,
  RejectionReason,
} from '../../../core/models/admin';
import { JobModerationStatus } from '../../../core/models/job';
import { AdminService } from '../../../core/services/admin.service';
import { LanguageService } from '../../../core/services/language.service';
import { DecisionForm } from '../../../shared/components/decision-form/decision-form';
import {
  FilterOption,
  FilterTabs,
} from '../../../shared/components/filter-tabs/filter-tabs';
import { PageLayout } from '../../../shared/components/page-layout/page-layout';
import { SearchInput } from '../../../shared/components/search-input/search-input';
import {
  countBy,
  matchesQuery,
} from '../../../shared/utils/collections';

const STATUSES: JobModerationStatus[] = [
  'pending',
  'approved',
  'rejected',
];
const REJECTION_REASONS: RejectionReason[] = [
  'misleading',
  'scam',
  'discriminatory',
  'incomplete',
  'duplicate',
  'other',
];

@Component({
  selector: 'app-admin-moderation',
  imports: [
    PageLayout,
    FilterTabs,
    SearchInput,
    DecisionForm,
  ],
  styleUrls: ['../admin.scss', './admin-moderation.scss'],
  templateUrl: './admin-moderation.html',
})
export class AdminModeration {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly rejectionReasons = REJECTION_REASONS;
  protected readonly status =
    signal<JobModerationStatus>('pending');
  protected readonly query = signal('');
  protected readonly rejectingId = signal<string | null>(
    null,
  );
  protected readonly rejectReason = signal<
    RejectionReason | ''
  >('');

  protected readonly statusOptions = computed<
    FilterOption<JobModerationStatus>[]
  >(() => {
    const counts = countBy(
      this.admin.moderation(),
      STATUSES,
      (item) => item.status,
    );
    return STATUSES.map((status) => ({
      value: status,
      label: this.language.t(`admin.moderation.${status}`),
      count: counts[status],
    }));
  });

  protected readonly items = computed(() =>
    this.admin
      .moderation()
      .filter(
        (item) =>
          item.status === this.status() &&
          matchesQuery(
            this.query(),
            item.job.title,
            item.job.company,
          ),
      )
      .sort((a, b) =>
        this.status() === 'pending'
          ? a.submittedAt.localeCompare(b.submittedAt)
          : (b.decidedAt ?? '').localeCompare(
              a.decidedAt ?? '',
            ),
      ),
  );

  protected approve(item: ModerationItem): void {
    this.admin.approve(item.id);
  }

  protected startReject(item: ModerationItem): void {
    this.rejectingId.set(item.id);
    this.rejectReason.set('');
  }

  protected confirmReject(
    item: ModerationItem,
    note: string,
  ): void {
    const reason = this.rejectReason();
    if (reason) {
      this.admin.reject(item.id, reason, note);
      this.rejectingId.set(null);
    }
  }

  protected reopen(item: ModerationItem): void {
    this.admin.reopen(item.id);
  }
}
