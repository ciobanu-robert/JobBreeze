import { Injectable } from '@angular/core';
import { Job } from '../models/job';
import { DEMO_COMPANIES } from '../../data/demo-companies';
import { DEMO_JOBS } from '../../data/demo-jobs';

@Injectable({ providedIn: 'root' })
export class JobService {
  readonly jobs: Job[] = DEMO_JOBS.map((job) => ({
    ...job,
    companyProfile: DEMO_COMPANIES.find(
      (company) => company.name === job.company,
    ),
  }));

  find(id: string): Job | undefined {
    return this.jobs.find((job) => job.id === id);
  }
}
