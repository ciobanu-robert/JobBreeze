import { Component, computed, input, output } from '@angular/core';
import { Job } from '../../../core/models/job';
import { Dialog } from '../dialog/dialog';
import { cardFacts } from '../profile-details/card-facts';
import { ProfileDetails } from '../profile-details/profile-details';

@Component({
  selector: 'app-job-details-dialog',
  imports: [Dialog, ProfileDetails],
  template: `
    <app-dialog
      size="lg"
      [open]="!!job()"
      [heading]="job()?.title ?? ''"
      [subheading]="job()?.company ?? ''"
      (closed)="closed.emit()"
    >
      @if (job(); as job) {
        <app-profile-details
          part="front"
          [facts]="facts()"
          [candidate]="job.candidateProfile"
          [job]="job.candidateProfile ? undefined : job"
        >
        </app-profile-details>
        @if (job.candidateProfile || job.companyProfile) {
          <app-profile-details
            [candidate]="job.candidateProfile"
            [company]="job.companyProfile"
            [jobLocation]="job.location"
          >
          </app-profile-details>
        }
      }
      <ng-container ngProjectAs="[dialogFooter]">
        <ng-content select="[dialogFooter]"></ng-content>
      </ng-container>
    </app-dialog>
  `,
})
export class JobDetailsDialog {
  readonly job = input<Job | null>(null);
  readonly closed = output<void>();

  protected readonly facts = computed(() => {
    const job = this.job();
    return job ? cardFacts(job) : [];
  });
}
