import { Injectable, computed, signal } from '@angular/core';
import { Application } from '../models/application';
import { Job } from '../models/job';
import { DEMO_APPLICATIONS } from '../../data/demo-applications';
import { DEMO_COMPANIES } from '../../data/demo-companies';
import { DEMO_JOBS } from '../../data/demo-jobs';
import {
  SavedMap,
  withSaved,
  withoutSaved,
} from '../../shared/utils/saved';

export interface SavedJob {
  job: Job;
  savedAt: string;
}

@Injectable({ providedIn: 'root' })
export class JobService {
  readonly jobs: Job[] = DEMO_JOBS.map((job) => ({
    ...job,
    companyProfile: DEMO_COMPANIES.find(
      (company) => company.name === job.company,
    ),
  }));

  private readonly savedStore = signal<SavedMap>({});
  private readonly applicationsStore = signal<
    Application[]
  >(DEMO_APPLICATIONS);

  readonly applications =
    this.applicationsStore.asReadonly();

  readonly savedJobs = computed<SavedJob[]>(() => {
    const saved = this.savedStore();
    return this.jobs
      .filter((job) => saved[job.id])
      .map((job) => ({ job, savedAt: saved[job.id] }))
      .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  });

  find(id: string): Job | undefined {
    return this.jobs.find((job) => job.id === id);
  }

  save(id: string): void {
    this.savedStore.update((saved) => withSaved(saved, id));
  }

  unsave(id: string): void {
    this.savedStore.update((saved) =>
      withoutSaved(saved, id),
    );
  }

  apply(job: Job): void {
    const id = `app-${job.id}`;
    this.applicationsStore.update((list) =>
      list.some((application) => application.id === id)
        ? list
        : [
            {
              id,
              title: job.title,
              company: job.company,
              location: job.location,
              status: 'pending',
              appliedAt: new Date().toISOString(),
            },
            ...list,
          ],
    );
    this.unsave(job.id);
  }
}
