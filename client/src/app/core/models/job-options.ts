import { CandidateStatus } from './candidate';
import { ExperienceRange } from './candidate-filters';
import { Job } from './job';

export interface SelectOption<T extends string = string> {
  value: T;
  labelKey: string;
}

export type JobSelectField = keyof Pick<
  Job,
  'workType' | 'contract' | 'seniority'
>;

export interface JobSelect {
  field: JobSelectField;
  labelKey: string;
  options: SelectOption[];
}

export const JOB_SELECTS: JobSelect[] = [
  {
    field: 'workType',
    labelKey: 'browse.filtersRemoteModeLabel',
    options: [
      {
        value: 'Remote',
        labelKey: 'browse.remoteModeRemote',
      },
      {
        value: 'Hybrid',
        labelKey: 'browse.remoteModeHybrid',
      },
      {
        value: 'On-site',
        labelKey: 'browse.remoteModeOnSite',
      },
    ],
  },
  {
    field: 'contract',
    labelKey: 'browse.filtersContractLabel',
    options: [
      {
        value: 'Full-time',
        labelKey: 'browse.contractFullTime',
      },
      {
        value: 'Part-time',
        labelKey: 'browse.contractPartTime',
      },
      {
        value: 'Contract',
        labelKey: 'browse.contractContract',
      },
      {
        value: 'Internship',
        labelKey: 'browse.contractInternship',
      },
    ],
  },
  {
    field: 'seniority',
    labelKey: 'browse.filtersSeniorityLabel',
    options: [
      {
        value: 'Junior',
        labelKey: 'browse.seniorityJunior',
      },
      {
        value: 'Mid-level',
        labelKey: 'browse.seniorityMid',
      },
      {
        value: 'Senior',
        labelKey: 'browse.senioritySenior',
      },
      { value: 'Lead', labelKey: 'browse.seniorityLead' },
    ],
  },
];

export const CANDIDATE_STATUS_OPTIONS: SelectOption<CandidateStatus>[] =
  (['pending', 'shortlisted', 'rejected'] as const).map(
    (status) => ({
      value: status,
      labelKey: `applications.status.${status}`,
    }),
  );

export const EXPERIENCE_OPTIONS: SelectOption<
  Exclude<ExperienceRange, ''>
>[] = [
  {
    value: 'entry',
    labelKey: 'candidates.experienceEntry',
  },
  { value: 'mid', labelKey: 'candidates.experienceMid' },
  {
    value: 'senior',
    labelKey: 'candidates.experienceSenior',
  },
];
