const USER_ROLES = ['seeker', 'company', 'admin'];

const USER_STATUSES = [
  'active',
  'warned',
  'suspended',
  'banned',
];

const USER_HISTORY_ACTIONS = [
  'joined',
  'warned',
  'suspended',
  'banned',
  'reactivated',
  'contentRemoved',
];

const LANGUAGES = ['ro', 'en'];

const THEMES = ['light', 'dark', 'system'];

const WORK_TYPES = ['Remote', 'Hybrid', 'On-site'];

const CONTRACTS = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];

const SENIORITIES = [
  'Junior',
  'Mid-level',
  'Senior',
  'Lead',
];

const MODERATION_STATUSES = [
  'pending',
  'approved',
  'rejected',
];

const MODERATION_FLAGS = [
  'noSalary',
  'shortDescription',
  'externalContact',
  'bannedKeyword',
];

const REJECTION_REASONS = [
  'misleading',
  'scam',
  'discriminatory',
  'incomplete',
  'duplicate',
  'other',
];

const APPLICATION_STATUSES = [
  'pending',
  'shortlisted',
  'rejected',
  'accepted',
];

const COMPANY_STATUSES = [
  'active',
  'inactive',
  'deregistered',
];

const TEAM_PERMISSIONS = [
  'jobs.create',
  'jobs.edit',
  'jobs.delete',
  'candidates.view',
  'candidates.message',
  'candidates.decide',
  'company.edit',
  'team.manage',
];

const MEMBER_STATUSES = ['active', 'invited', 'suspended'];

const REPORT_TARGET_TYPES = [
  'job',
  'candidate',
  'conversation',
];

const REPORT_REASONS = [
  'spam',
  'fraud',
  'inaccurate',
  'offensive',
  'harassment',
  'other',
];

const REPORT_STATUSES = ['open', 'resolved', 'dismissed'];

const REPORT_ACTIONS = ['removed', 'warned', 'suspended'];

const SAVED_KINDS = ['job', 'candidate'];

const MESSAGE_SENDER_ROLES = ['seeker', 'company'];

const JOBBY_SENDERS = ['me', 'jobby'];

module.exports = {
  USER_ROLES,
  USER_STATUSES,
  USER_HISTORY_ACTIONS,
  LANGUAGES,
  THEMES,
  WORK_TYPES,
  CONTRACTS,
  SENIORITIES,
  MODERATION_STATUSES,
  MODERATION_FLAGS,
  REJECTION_REASONS,
  APPLICATION_STATUSES,
  COMPANY_STATUSES,
  TEAM_PERMISSIONS,
  MEMBER_STATUSES,
  REPORT_TARGET_TYPES,
  REPORT_REASONS,
  REPORT_STATUSES,
  REPORT_ACTIONS,
  SAVED_KINDS,
  MESSAGE_SENDER_ROLES,
  JOBBY_SENDERS,
};
