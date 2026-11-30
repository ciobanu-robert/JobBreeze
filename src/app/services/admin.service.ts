import { Injectable, computed, inject, signal } from '@angular/core';
import {
  AdminReport,
  AdminUser,
  ModerationFlag,
  ModerationItem,
  PlatformSettings,
  RejectionReason,
  ReportAction,
  ReportEvidence,
  UserHistoryAction,
} from '../models/admin';
import { Job, JobModerationStatus } from '../models/job';
import {
  DEMO_MODERATION,
  DEMO_PLATFORM_SETTINGS,
  DEMO_REPORTS,
  DEMO_USERS,
  demoMetrics,
} from '../pages/admin/demo-admin';
import { CompanyProfileService } from './company-profile.service';
import { CandidateService } from './candidate.service';
import { LanguageService } from './language.service';
import { DEMO_JOBS } from '../components/job-swipe-deck/demo-jobs';
import { candidateToJob } from '../utils/candidate-mappers';

const METRIC_DAYS = 180;
const SHORT_DESCRIPTION = 80;
/** Jobs containing any of these are always flagged for review. */
const BANNED_KEYWORDS = [
  'taxă de înscriere',
  'investiție inițială',
  'câștig garantat',
  'plată în avans',
];
const CONTACT_PATTERN =
  /(\b\d{4}[\s.-]?\d{3}[\s.-]?\d{3}\b|whatsapp|telegram|@[a-z0-9-]+\.[a-z]{2,})/i;

function now(): string {
  return new Date().toISOString();
}

function today(): string {
  return now().slice(0, 10);
}

function addDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export interface SubmitOptions {
  submittedBy: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly companyService = inject(CompanyProfileService);
  private readonly candidateService = inject(CandidateService);
  private readonly language = inject(LanguageService);

  private readonly settingsStore = signal<PlatformSettings>(
    DEMO_PLATFORM_SETTINGS,
  );
  private readonly moderationStore =
    signal<ModerationItem[]>(DEMO_MODERATION);
  private readonly reportsStore =
    signal<AdminReport[]>(DEMO_REPORTS);
  private readonly usersStore = signal<AdminUser[]>(DEMO_USERS);

  readonly settings = this.settingsStore.asReadonly();
  readonly moderation = this.moderationStore.asReadonly();
  readonly reports = this.reportsStore.asReadonly();
  readonly users = this.usersStore.asReadonly();
  readonly metrics = demoMetrics(METRIC_DAYS);

  readonly pendingJobs = computed(() =>
    this.moderation().filter((item) => item.status === 'pending'),
  );
  readonly openReports = computed(() =>
    this.reports().filter((report) => report.status === 'open'),
  );

  // ---- settings

  updateSettings(changes: Partial<PlatformSettings>): void {
    this.settingsStore.update((current) => ({
      ...current,
      ...changes,
    }));
  }

  // ---- moderation

  flagsFor(job: Job): ModerationFlag[] {
    const text = `${job.title} ${job.description}`.toLowerCase();
    const flags: ModerationFlag[] = [];
    if (!job.salary.trim()) {
      flags.push('noSalary');
    }
    if (job.description.trim().length < SHORT_DESCRIPTION) {
      flags.push('shortDescription');
    }
    if (CONTACT_PATTERN.test(text)) {
      flags.push('externalContact');
    }
    if (
      BANNED_KEYWORDS.some((keyword) =>
        text.includes(keyword.toLowerCase()),
      )
    ) {
      flags.push('bannedKeyword');
    }
    return flags;
  }

  /** Sends a job to the moderation queue; every job is reviewed. */
  submitJob(job: Job, options: SubmitOptions): JobModerationStatus {
    const flags = this.flagsFor(job);
    const status: JobModerationStatus = 'pending';

    const item: ModerationItem = {
      id: `mod-${job.id}`,
      job,
      submittedBy: options.submittedBy,
      submittedAt: now(),
      flags,
      status,
    };
    this.moderationStore.update((items) => [
      item,
      ...items.filter((existing) => existing.job.id !== job.id),
    ]);
    return status;
  }

  approve(id: string, note?: string): void {
    this.decide(id, { status: 'approved', note });
  }

  reject(id: string, reason: RejectionReason, note?: string): void {
    this.decide(id, {
      status: 'rejected',
      rejectionReason: reason,
      note,
    });
  }

  reopen(id: string): void {
    this.decide(id, {
      status: 'pending',
      rejectionReason: undefined,
      note: undefined,
    });
  }

  private decide(id: string, changes: Partial<ModerationItem>): void {
    let decided: ModerationItem | undefined;
    this.moderationStore.update((items) =>
      items.map((item) => {
        if (item.id !== id) {
          return item;
        }
        decided = {
          ...item,
          ...changes,
          decidedAt:
            changes.status === 'pending' ? undefined : now(),
        };
        return decided;
      }),
    );
    if (decided) {
      this.companyService.setJobModeration(
        decided.job.id,
        decided.status,
        decided.note,
      );
    }
  }

  // ---- reports

  addReport(
    report: Omit<AdminReport, 'id' | 'createdAt' | 'status'>,
  ): void {
    this.reportsStore.update((reports) => [
      {
        ...report,
        id: `rep-${Date.now()}`,
        createdAt: now(),
        status: 'open',
      },
      ...reports,
    ]);
  }

  /** Finds the account behind a name shown on a card or in a chat. */
  userIdByName(name: string): string | null {
    const wanted = name.trim().toLowerCase();
    return (
      this.users().find(
        (user) => user.name.toLowerCase() === wanted,
      )?.id ?? null
    );
  }

  /**
   * The reported content: the copy saved with the report, or else the
   * job or candidate as it is now on the platform.
   */
  evidenceFor(report: AdminReport): ReportEvidence | null {
    if (report.evidence) {
      return report.evidence;
    }
    const id = report.targetId;
    if (report.targetType === 'job') {
      const job =
        this.moderation().find((item) => item.job.id === id)?.job ??
        this.companyService.jobs().find((item) => item.id === id) ??
        DEMO_JOBS.find((item) => item.id === id);
      return job ? { kind: 'listing', job } : null;
    }
    if (report.targetType === 'candidate') {
      const candidate = this.candidateService
        .candidates()
        .find((item) => item.id === id);
      return candidate
        ? {
            kind: 'listing',
            job: candidateToJob(
              candidate,
              this.language.t('candidates.yearsExperience'),
            ),
          }
        : null;
    }
    return null;
  }

  reportsForTarget(targetId: string): AdminReport[] {
    return this.reports().filter(
      (report) => report.targetId === targetId,
    );
  }

  dismissReport(id: string, note?: string): void {
    this.closeReports(id, { status: 'dismissed', note });
  }

  /** Resolves every open report on the same target with one action. */
  resolveReport(id: string, action: ReportAction, note?: string): void {
    const report = this.reports().find((item) => item.id === id);
    if (!report) {
      return;
    }
    this.closeReports(id, { status: 'resolved', action, note });

    if (action === 'removed' && report.targetType === 'job') {
      const item = this.moderation().find(
        (entry) => entry.job.id === report.targetId,
      );
      if (item) {
        this.reject(item.id, 'other', note);
      } else {
        this.companyService.setJobModeration(
          report.targetId,
          'rejected',
          note,
        );
      }
    }
    if (report.ownerId) {
      if (action === 'warned') {
        this.warnUser(report.ownerId, note);
      } else if (action === 'suspended') {
        this.suspendUser(report.ownerId, 7, note);
      } else {
        this.log(report.ownerId, 'contentRemoved', note);
      }
    }
  }

  private closeReports(
    id: string,
    changes: Partial<AdminReport>,
  ): void {
    const target = this.reports().find((item) => item.id === id);
    if (!target) {
      return;
    }
    const resolvedAt = now();
    this.reportsStore.update((reports) =>
      reports.map((report) =>
        report.targetId === target.targetId &&
        (report.id === id || report.status === 'open')
          ? { ...report, ...changes, resolvedAt }
          : report,
      ),
    );
  }

  // ---- users

  warnUser(id: string, note?: string): void {
    this.patchUser(id, 'warned', (user) => ({
      ...user,
      status: user.status === 'active' ? 'warned' : user.status,
    }), note);
  }

  suspendUser(id: string, days: number, note?: string): void {
    this.patchUser(id, 'suspended', (user) => ({
      ...user,
      status: 'suspended',
      suspendedUntil: addDays(days),
    }), note);
  }

  banUser(id: string, note?: string): void {
    this.patchUser(id, 'banned', (user) => ({
      ...user,
      status: 'banned',
      suspendedUntil: undefined,
    }), note);
  }

  reactivateUser(id: string, note?: string): void {
    this.patchUser(id, 'reactivated', (user) => ({
      ...user,
      status: 'active',
      suspendedUntil: undefined,
    }), note);
  }

  private log(
    id: string,
    action: UserHistoryAction,
    note?: string,
  ): void {
    this.patchUser(id, action, (user) => user, note);
  }

  private patchUser(
    id: string,
    action: UserHistoryAction,
    change: (user: AdminUser) => AdminUser,
    note?: string,
  ): void {
    this.usersStore.update((users) =>
      users.map((user) => {
        if (user.id !== id) {
          return user;
        }
        const updated = change(user);
        return {
          ...updated,
          history: [
            ...updated.history,
            { date: today(), action, note: note || undefined },
          ],
        };
      }),
    );
  }
}
