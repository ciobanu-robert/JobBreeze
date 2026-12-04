export type ReportReason =
  | 'spam'
  | 'fraud'
  | 'inaccurate'
  | 'offensive'
  | 'harassment'
  | 'other';

export interface ReportDraft {
  reason: ReportReason;
  details: string;
}
