export type ReportReason =
  | 'spam'
  | 'fraud'
  | 'inaccurate'
  | 'offensive'
  | 'harassment'
  | 'other';

/** What the reporter fills in, before it becomes an admin report. */
export interface ReportDraft {
  reason: ReportReason;
  details: string;
}
