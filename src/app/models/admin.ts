import { Job, JobModerationStatus } from './job';
import { ReportReason } from './job-report';

export type ModerationFlag =
  | 'noSalary'
  | 'shortDescription'
  | 'externalContact'
  | 'bannedKeyword';

export type RejectionReason =
  | 'misleading'
  | 'scam'
  | 'discriminatory'
  | 'incomplete'
  | 'duplicate'
  | 'other';

export interface ModerationItem {
  id: string;
  job: Job;
  submittedBy: string;
  submittedAt: string;
  flags: ModerationFlag[];
  status: JobModerationStatus;
  decidedAt?: string;
  rejectionReason?: RejectionReason;
  note?: string;
}

export type ReportTargetType = 'job' | 'candidate' | 'conversation';
export type ReportStatus = 'open' | 'resolved' | 'dismissed';
export type ReportAction = 'removed' | 'warned' | 'suspended';

export interface AdminReport {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  targetTitle: string;
  targetSubtitle: string;
  /** The account behind the reported content. */
  ownerId: string | null;
  reason: ReportReason;
  details: string;
  reporterName: string;
  createdAt: string;
  status: ReportStatus;
  action?: ReportAction;
  resolvedAt?: string;
  note?: string;
  /** A copy of the reported content, taken when the report was sent. */
  evidence?: ReportEvidence;
}

export interface ReportedMessage {
  author: string;
  /** True when the reported account wrote the message. */
  fromReported: boolean;
  text: string;
  sentAt: string;
  attachments?: string[];
}

export type ReportEvidence =
  | { kind: 'listing'; job: Job }
  | {
      kind: 'conversation';
      reporter: string;
      reported: string;
      jobTitle: string;
      messages: ReportedMessage[];
    };

export type AdminUserRole = 'seeker' | 'company';
export type AdminUserStatus =
  | 'active'
  | 'warned'
  | 'suspended'
  | 'banned';

export type UserHistoryAction =
  | 'joined'
  | 'warned'
  | 'suspended'
  | 'banned'
  | 'reactivated'
  | 'contentRemoved';

export interface UserHistoryEntry {
  date: string;
  action: UserHistoryAction;
  note?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
  location: string;
  status: AdminUserStatus;
  joinedAt: string;
  lastActiveAt: string;
  /** Applications for seekers, published jobs for companies. */
  activityCount: number;
  reportsCount: number;
  suspendedUntil?: string;
  history: UserHistoryEntry[];
}

export interface PlatformSettings {
  notifyNewReports: boolean;
}

export interface DailyMetric {
  date: string;
  seekers: number;
  companies: number;
  applications: number;
}
