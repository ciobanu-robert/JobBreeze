import {
  Injectable,
  computed,
  signal,
} from '@angular/core';
import {
  Candidate,
  CandidateStatus,
} from '../models/candidate';
import { DEMO_CANDIDATES } from '../../data/demo-candidates';
import {
  SavedMap,
  withSaved,
  withoutSaved,
} from '../../shared/utils/saved';

export interface SavedCandidate {
  candidate: Candidate;
  savedAt: string;
}

@Injectable({ providedIn: 'root' })
export class CandidateService {
  private readonly statuses = signal<
    Record<string, CandidateStatus>
  >({});
  private readonly savedStore = signal<SavedMap>({});

  readonly candidates = computed<Candidate[]>(() => {
    const statuses = this.statuses();
    return DEMO_CANDIDATES.map((candidate) => ({
      ...candidate,
      status: statuses[candidate.id] ?? candidate.status,
    }));
  });

  readonly shortlisted = computed(() =>
    this.candidates().filter(
      (candidate) => candidate.status === 'shortlisted',
    ),
  );

  readonly saved = computed<SavedCandidate[]>(() => {
    const saved = this.savedStore();
    return this.candidates()
      .filter(
        (candidate) =>
          saved[candidate.id] &&
          candidate.status === 'pending',
      )
      .map((candidate) => ({
        candidate,
        savedAt: saved[candidate.id],
      }))
      .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  });

  setStatus(id: string, status: CandidateStatus): void {
    this.statuses.update((statuses) => ({
      ...statuses,
      [id]: status,
    }));
  }

  save(id: string): void {
    this.savedStore.update((saved) => withSaved(saved, id));
  }

  unsave(id: string): void {
    this.savedStore.update((saved) =>
      withoutSaved(saved, id),
    );
  }

  shortlist(id: string): void {
    this.setStatus(id, 'shortlisted');
    this.unsave(id);
  }
}
