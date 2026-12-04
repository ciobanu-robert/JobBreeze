import {
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { Job } from '../../../core/models/job';
import { SectionHeader } from '../../../shared/components/section-header/section-header';
import { JobPostCard } from '../job-post-card/job-post-card';

@Component({
  selector: 'app-jobs-tab',
  imports: [SectionHeader, JobPostCard],
  styleUrl: './jobs-tab.scss',
  templateUrl: './jobs-tab.html',
})
export class JobsTab {
  protected readonly language = inject(LanguageService);

  readonly jobs = input.required<Job[]>();
  readonly companyName = input.required<string>();
  readonly changed = output<Job[]>();
  readonly submitted = output<Job>();

  protected readonly editingId = signal<string | null>(
    null,
  );

  protected addJob(): void {
    const company = this.companyName();
    const job: Job = {
      id: `job-${Date.now()}`,
      avatarInitial: company.charAt(0).toUpperCase(),
      title: '',
      company,
      location: '',
      workType: 'Remote',
      contract: 'Full-time',
      seniority: 'Mid-level',
      salary: '',
      description: '',
      tags: [],
      benefits: [],
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    this.changed.emit([job, ...this.jobs()]);
    this.editingId.set(job.id);
  }

  protected saveJob(updated: Job): void {
    this.submitted.emit(updated);
    this.changed.emit(
      this.jobs().map((job) =>
        job.id === updated.id ? updated : job,
      ),
    );
    this.editingId.set(null);
  }

  protected removeJob(id: string): void {
    this.changed.emit(
      this.jobs().filter((job) => job.id !== id),
    );
    if (this.editingId() === id) {
      this.editingId.set(null);
    }
  }

  protected cancelEdit(job: Job): void {
    if (!job.title) {
      this.removeJob(job.id);
    }
    this.editingId.set(null);
  }
}
