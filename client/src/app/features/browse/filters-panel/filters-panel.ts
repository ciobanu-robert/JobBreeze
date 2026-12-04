import {
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  CandidateFilters,
  EMPTY_CANDIDATE_FILTERS,
} from '../../../core/models/candidate-filters';
import {
  CANDIDATE_STATUS_OPTIONS,
  EXPERIENCE_OPTIONS,
  JOB_SELECTS,
} from '../../../core/models/job-options';
import {
  EMPTY_JOB_FILTERS,
  JobFilters,
} from '../../../core/models/job-filters';
import { LanguageService } from '../../../core/services/language.service';
import { SessionService } from '../../../core/services/session.service';
import { Dialog } from '../../../shared/components/dialog/dialog';

@Component({
  selector: 'app-filters-panel',
  imports: [Dialog],
  styleUrl: './filters-panel.scss',
  templateUrl: './filters-panel.html',
})
export class FiltersPanel {
  readonly open = input(false);
  readonly filters = input<JobFilters>(EMPTY_JOB_FILTERS);
  readonly candidateFilters = input<CandidateFilters>(
    EMPTY_CANDIDATE_FILTERS,
  );
  readonly jobTitles = input<string[]>([]);
  readonly closed = output<void>();
  readonly applied = output<JobFilters>();
  readonly candidatesApplied = output<CandidateFilters>();

  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  protected readonly jobSelects = JOB_SELECTS;
  protected readonly statusOptions =
    CANDIDATE_STATUS_OPTIONS;
  protected readonly experienceOptions = EXPERIENCE_OPTIONS;

  protected readonly jobDraft = signal(EMPTY_JOB_FILTERS);
  protected readonly candidateDraft = signal(
    EMPTY_CANDIDATE_FILTERS,
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.jobDraft.set(this.filters());
        this.candidateDraft.set(this.candidateFilters());
      }
    });
  }

  protected setJob<K extends keyof JobFilters>(
    key: K,
    value: JobFilters[K],
  ): void {
    this.jobDraft.update((draft) => ({
      ...draft,
      [key]: value,
    }));
  }

  protected setCandidate<K extends keyof CandidateFilters>(
    key: K,
    value: CandidateFilters[K],
  ): void {
    this.candidateDraft.update((draft) => ({
      ...draft,
      [key]: value,
    }));
  }

  protected salaryFrom(value: string): number | null {
    return value === '' ? null : Number(value);
  }

  protected clear(): void {
    this.jobDraft.set(EMPTY_JOB_FILTERS);
    this.candidateDraft.set(EMPTY_CANDIDATE_FILTERS);
  }

  protected apply(): void {
    if (this.session.isCompany()) {
      const draft = this.candidateDraft();
      this.candidatesApplied.emit({
        ...draft,
        location: draft.location.trim(),
        skill: draft.skill.trim(),
      });
    } else {
      const draft = this.jobDraft();
      this.applied.emit({
        ...draft,
        location: draft.location.trim(),
      });
    }
    this.closed.emit();
  }
}
