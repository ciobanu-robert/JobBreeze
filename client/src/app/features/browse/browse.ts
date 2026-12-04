import {
  Component,
  computed,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { CandidateStatus } from '../../core/models/candidate';
import {
  CandidateFilters,
  EMPTY_CANDIDATE_FILTERS,
} from '../../core/models/candidate-filters';
import {
  EMPTY_JOB_FILTERS,
  JobFilters,
} from '../../core/models/job-filters';
import { CandidateService } from '../../core/services/candidate.service';
import { JobService } from '../../core/services/job.service';
import { LanguageService } from '../../core/services/language.service';
import { SessionService } from '../../core/services/session.service';
import { candidateToJob } from '../../shared/utils/candidate-mappers';
import { FiltersPanel } from './filters-panel/filters-panel';
import {
  candidateMatches,
  jobMatches,
} from './job-matching';
import {
  JobSwipeDeck,
  SwipeEvent,
} from './job-swipe-deck/job-swipe-deck';

@Component({
  selector: 'app-browse',
  imports: [JobSwipeDeck, FiltersPanel],
  styleUrl: './browse.scss',
  templateUrl: './browse.html',
})
export class Browse {
  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  private readonly jobService = inject(JobService);
  private readonly candidateService = inject(
    CandidateService,
  );

  protected readonly isFiltersOpen = signal(false);
  protected readonly filters = signal<JobFilters>(
    EMPTY_JOB_FILTERS,
  );
  protected readonly candidateFilters =
    signal<CandidateFilters>(EMPTY_CANDIDATE_FILTERS);

  protected readonly jobs = computed(() =>
    this.jobService.jobs.filter((job) =>
      jobMatches(job, this.filters()),
    ),
  );

  protected readonly jobTitles = computed(() => [
    ...new Set(
      this.candidateService
        .candidates()
        .map((c) => c.jobTitle),
    ),
  ]);

  protected readonly matchingCandidates = computed(() =>
    this.candidateService
      .candidates()
      .filter((c) =>
        candidateMatches(c, this.candidateFilters()),
      ),
  );

  protected readonly candidateCards = computed(() => {
    this.candidateFilters();
    const label = this.language.t(
      'candidates.yearsExperience',
    );
    return untracked(this.matchingCandidates)
      .filter((c) => c.status === 'pending')
      .map((c) => candidateToJob(c, label));
  });

  protected onCardSwiped(event: SwipeEvent): void {
    const isCompany = this.session.isCompany();
    if (event.direction === 'save') {
      if (isCompany) {
        this.candidateService.save(event.id);
      } else {
        this.jobService.save(event.id);
      }
      return;
    }
    if (isCompany) {
      this.setCandidateStatus(
        event.id,
        event.direction === 'like'
          ? 'shortlisted'
          : 'rejected',
      );
    }
  }

  protected onCardUndone(event: SwipeEvent): void {
    const isCompany = this.session.isCompany();
    if (event.direction === 'save') {
      if (isCompany) {
        this.candidateService.unsave(event.id);
      } else {
        this.jobService.unsave(event.id);
      }
      return;
    }
    if (isCompany) {
      this.setCandidateStatus(event.id, 'pending');
    }
  }

  private setCandidateStatus(
    id: string,
    status: CandidateStatus,
  ): void {
    this.candidateService.setStatus(id, status);
  }
}
