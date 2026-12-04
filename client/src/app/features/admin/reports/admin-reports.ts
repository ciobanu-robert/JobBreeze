import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AdminReport,
  ReportAction,
  ReportEvidence,
  ReportStatus,
  ReportTargetType,
} from '../../../core/models/admin';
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
import { ReportEvidenceDialog } from './report-evidence-dialog/report-evidence-dialog';

type TypeFilter = ReportTargetType | 'all';
type Decision = ReportAction | 'dismissed';

const STATUSES: ReportStatus[] = [
  'open',
  'resolved',
  'dismissed',
];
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
  imports: [
    PageLayout,
    FilterTabs,
    SearchInput,
    DecisionForm,
    RouterLink,
    ReportEvidenceDialog,
  ],
  styleUrls: ['../admin.scss', './admin-reports.scss'],
  templateUrl: './admin-reports.html',
})
export class AdminReports {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly status = signal<ReportStatus>('open');
  protected readonly typeFilter = signal<TypeFilter>('all');
  protected readonly query = signal('');
  protected readonly decidingId = signal<string | null>(
    null,
  );
  protected readonly decision = signal<Decision | null>(
    null,
  );
  protected readonly viewing = signal<ReportGroup | null>(
    null,
  );

  protected readonly statusOptions = computed<
    FilterOption<ReportStatus>[]
  >(() => {
    const counts = countBy(
      this.admin.reports(),
      STATUSES,
      (report) => report.status,
    );
    return STATUSES.map((status) => ({
      value: status,
      label: this.language.t(
        `admin.reportStatus.${status}`,
      ),
      count: counts[status],
    }));
  });

  protected readonly typeOptions = computed<
    FilterOption<TypeFilter>[]
  >(() =>
    TYPE_FILTERS.map((type) => ({
      value: type,
      label: this.language.t(`admin.targetFilter.${type}`),
    })),
  );

  protected readonly groups = computed<ReportGroup[]>(
    () => {
      const groups = new Map<string, ReportGroup>();
      for (const report of this.admin.reports()) {
        if (
          report.status !== this.status() ||
          (this.typeFilter() !== 'all' &&
            report.targetType !== this.typeFilter()) ||
          !matchesQuery(
            this.query(),
            report.targetTitle,
            report.targetSubtitle,
            report.reporterName,
          )
        ) {
          continue;
        }
        let group = groups.get(report.targetId);
        if (!group) {
          group = {
            targetId: report.targetId,
            targetType: report.targetType,
            targetTitle: report.targetTitle,
            targetSubtitle: report.targetSubtitle,
            reports: [],
            evidence: null,
          };
          groups.set(report.targetId, group);
        }
        group.reports.push(report);
        group.evidence ??= this.admin.evidenceFor(report);
      }
      return [...groups.values()].sort(
        (a, b) =>
          b.reports.length - a.reports.length ||
          b.reports[0].createdAt.localeCompare(
            a.reports[0].createdAt,
          ),
      );
    },
  );

  protected decisionsFor(group: ReportGroup): Decision[] {
    return DECISIONS.filter((decision) => {
      if (decision === 'dismissed') {
        return true;
      }
      if (decision === 'removed') {
        return group.targetType !== 'conversation';
      }
      return !!group.reports[0].ownerId;
    });
  }

  protected choose(
    group: ReportGroup,
    decision: Decision,
  ): void {
    this.decidingId.set(group.targetId);
    this.decision.set(decision);
  }

  protected cancel(): void {
    this.decidingId.set(null);
    this.decision.set(null);
  }

  protected confirm(
    group: ReportGroup,
    note: string,
  ): void {
    const decision = this.decision();
    const id = group.reports[0].id;
    if (decision === 'dismissed') {
      this.admin.dismissReport(id, note);
    } else if (decision) {
      this.admin.resolveReport(id, decision, note);
    }
    this.cancel();
  }
}
