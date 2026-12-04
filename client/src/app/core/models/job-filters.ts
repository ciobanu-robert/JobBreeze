import { Job } from './job';

export type JobFilters = Pick<
  Job,
  'location' | 'workType' | 'contract' | 'seniority'
> & {
  salaryMin: number | null;
};

export const EMPTY_JOB_FILTERS: JobFilters = {
  location: '',
  workType: '',
  contract: '',
  seniority: '',
  salaryMin: null,
};
