import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardShell } from '../../../components/dashboard-shell/dashboard-shell';
import { ReportEvidenceDialog } from './report-evidence-dialog/report-evidence-dialog';
import {
  AdminReport,
  ReportAction,
  ReportEvidence,
  ReportStatus,
  ReportTargetType,
} from '../../../models/admin';
import { AdminService } from '../../../services/admin.service';
import { LanguageService } from '../../../services/language.service';
import { formatDate } from '../../../utils/date-format';

type TypeFilter = ReportTargetType | 'all';
type Decision = ReportAction | 'dismissed';

const STATUSES: ReportStatus[] = ['open', 'resolved', 'dismissed'];
const TYPE_FILTERS: TypeFilter[] = [
  'all',
  'job',
  'candidate',
  'conversation',
];
const DECISIONS: Decision[] = [
  'dismissed',
  'removed',
  'warned',
  'suspended',
];

/** All reports about the same piece of content, handled together. */
interface ReportGroup {
  targetId: string;
  targetType: ReportTargetType;
  targetTitle: string;
  targetSubtitle: string;
  reports: AdminReport[];
  evidence: ReportEvidence | null;
}

@Component({
  selector: 'app-admin-reports',
  imports: [DashboardShell, RouterLink, ReportEvidenceDialog],
  styleUrls: ['../admin-page.scss', './admin-reports.scss'],
  templateUrl: './admin-reports.html',
})
export class AdminReports {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly statuses = STATUSES;
  protected readonly typeFilters = TYPE_FILTERS;
  protected readonly decisions = DECISIONS;

  protected readonly status = signal<ReportStatus>('open');
  protected readonly typeFilter = signal<TypeFilter>('all');
  protected readonly query = signal('');
  protected readonly decidingId = signal<string | null>(null);
  protected readonly decision = signal<Decision | null>(null);
  protected readonly note = signal('');
  protected readonly viewing = signal<ReportGroup | null>(null);

  protected readonly counts = computed(() => {
    const counts: Record<ReportStatus, number> = {
      open: 0,
      resolved: 0,
      dismissed: 0,
    };
    for (const report of this.admin.reports()) {
      counts[report.status]++;
    }
    return counts;
  });

  protected readonly groups = computed<ReportGroup[]>(() => {
    const query = this.query().trim().toLowerCase();
    const groups = new Map<string, ReportGroup>();
    for (const report of this.admin.reports()) {
      if (
        report.status !== this.status() ||
        (this.typeFilter() !== 'all' &&
          report.targetType !== this.typeFilter()) ||
        (query &&
          !`${report.targetTitle} ${report.targetSubtitle} ${report.reporterName}`
            .toLowerCase()
            .includes(query))
      ) {
        continue;
      }
      const group = groups.get(report.targetId) ?? {
        targetId: report.targetId,
        targetType: report.targetType,
        targetTitle: report.targetTitle,
        targetSubtitle: report.targetSubtitle,
        reports: [],
        evidence: null,
      };
      group.reports.push(report);
      group.evidence ??= this.admin.evidenceFor(report);
      groups.set(report.targetId, group);
    }
    // Most-reported content first, then the most recent.
    return [...groups.values()].sort(
      (a, b) =>
        b.reports.length - a.reports.length ||
        b.reports[0].createdAt.localeCompare(a.reports[0].createdAt),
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

  protected canApply(group: ReportGroup, decision: Decision): boolean {
    if (decision === 'dismissed') {
      return true;
    }
    // A chat can't be taken down, only its author can be acted on.
    if (decision === 'removed') {
      return group.targetType !== 'conversation';
    }
    return !!group.reports[0].ownerId;
  }

  protected choose(group: ReportGroup, decision: Decision): void {
    this.decidingId.set(group.targetId);
    this.decision.set(decision);
    this.note.set('');
  }

  protected cancel(): void {
    this.decidingId.set(null);
    this.decision.set(null);
  }

  protected confirm(group: ReportGroup): void {
    const decision = this.decision();
    const id = group.reports[0].id;
    const note = this.note().trim();
    if (decision === 'dismissed') {
      this.admin.dismissReport(id, note);
    } else if (decision) {
      this.admin.resolveReport(id, decision, note);
    }
    this.cancel();
  }
}
