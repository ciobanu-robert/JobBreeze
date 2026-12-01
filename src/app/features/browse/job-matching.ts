import { Candidate } from '../../core/models/candidate';
import {
  CandidateFilters,
  ExperienceRange,
} from '../../core/models/candidate-filters';
import { Job } from '../../core/models/job';
import { JobFilters } from '../../core/models/job-filters';
import { matchesQuery } from '../../shared/utils/collections';

function salaryUpperBound(salary: string): number {
  const numbers = salary.match(/\d+/g)?.map(Number) ?? [];
  return numbers.length ? Math.max(...numbers) : 0;
}

function inExperienceRange(
  years: number,
  range: ExperienceRange,
): boolean {
  switch (range) {
    case 'entry':
      return years <= 1;
    case 'mid':
      return years >= 2 && years <= 4;
    case 'senior':
      return years >= 5;
    default:
      return true;
  }
}

export function jobMatches(
  job: Job,
  filters: JobFilters,
): boolean {
  return (
    matchesQuery(filters.location, job.location) &&
    (!filters.workType ||
      job.workType === filters.workType) &&
    (!filters.contract ||
      job.contract === filters.contract) &&
    (!filters.seniority ||
      job.seniority === filters.seniority) &&
    (filters.salaryMin === null ||
      salaryUpperBound(job.salary) >= filters.salaryMin)
  );
}

export function candidateMatches(
  candidate: Candidate,
  filters: CandidateFilters,
): boolean {
  return (
    (!filters.jobTitle ||
      candidate.jobTitle === filters.jobTitle) &&
    (!filters.status ||
      candidate.status === filters.status) &&
    matchesQuery(filters.location, candidate.location) &&
    inExperienceRange(
      candidate.experienceYears,
      filters.experience,
    ) &&
    (!filters.skill ||
      candidate.skills.some((skill) =>
        matchesQuery(filters.skill, skill),
      ))
  );
}
