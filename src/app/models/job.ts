import { CompanyProfile } from './company';
import { CandidateProfile } from './profile';

export type JobModerationStatus =
  | 'pending'
  | 'approved'
  | 'rejected';

export interface Job {
  id: string;
  avatarInitial: string;
  title: string;
  company: string;
  location: string;
  workType: string;
  contract: string;
  seniority: string;
  salary: string;
  description: string;
  tags: string[];
  benefits: string[];
  applicants?: number;
  publishedAt?: string;
  appliedAt?: string;
  candidateProfile?: CandidateProfile;
  companyProfile?: CompanyProfile;
  moderation?: JobModerationStatus;
  moderationNote?: string;
}
