import { Component, computed, inject, signal } from '@angular/core';
import { DashboardShell } from '../../../components/dashboard-shell/dashboard-shell';
import { ModerationItem, RejectionReason } from '../../../models/admin';
import { JobModerationStatus } from '../../../models/job';
import { AdminService } from '../../../services/admin.service';
import { LanguageService } from '../../../services/language.service';
import { formatDate } from '../../../utils/date-format';

const STATUSES: JobModerationStatus[] = ['pending', 'approved', 'rejected'];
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
  imports: [DashboardShell],
  styleUrls: ['../admin-page.scss', './admin-moderation.scss'],
  templateUrl: './admin-moderation.html',
})
export class AdminModeration {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly statuses = STATUSES;
  protected readonly rejectionReasons = REJECTION_REASONS;

  protected readonly status = signal<JobModerationStatus>('pending');
  protected readonly query = signal('');
  protected readonly rejectingId = signal<string | null>(null);
  protected readonly rejectReason = signal<RejectionReason | ''>('');
  protected readonly rejectNote = signal('');

  protected readonly counts = computed(() => {
    const counts: Record<JobModerationStatus, number> = {
      pending: 0,
      approved: 0,
      rejected: 0,
    };
    for (const item of this.admin.moderation()) {
      counts[item.status]++;
    }
    return counts;
  });

  protected readonly items = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.admin
      .moderation()
      .filter(
        (item) =>
          item.status === this.status() &&
          (!query ||
            item.job.title.toLowerCase().includes(query) ||
            item.job.company.toLowerCase().includes(query)),
      )
      .sort((a, b) =>
        // Oldest first while waiting, newest decisions first after.
        this.status() === 'pending'
          ? a.submittedAt.localeCompare(b.submittedAt)
          : (b.decidedAt ?? '').localeCompare(a.decidedAt ?? ''),
      );
  });

  protected dateTime(value: string): string {
    return formatDate(value, this.language.currentLanguage(), {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  protected approve(item: ModerationItem): void {
    this.admin.approve(item.id);
  }

  protected startReject(item: ModerationItem): void {
    this.rejectingId.set(item.id);
    this.rejectReason.set('');
    this.rejectNote.set('');
  }

  protected confirmReject(item: ModerationItem): void {
    const reason = this.rejectReason();
    if (!reason) {
      return;
    }
    this.admin.reject(item.id, reason, this.rejectNote().trim());
    this.rejectingId.set(null);
  }

  protected reopen(item: ModerationItem): void {
    this.admin.reopen(item.id);
  }
}
