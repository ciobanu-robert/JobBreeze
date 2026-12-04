import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { Job } from '../../../core/models/job';
import {
  JOB_SELECTS,
  JobSelect,
  JobSelectField,
} from '../../../core/models/job-options';
import { TagInput } from '../../../shared/components/tag-input/tag-input';

type TextField =
  'title' | 'location' | 'salary' | 'description';

@Component({
  selector: 'app-job-post-card',
  imports: [TagInput],
  styleUrl: './job-post-card.scss',
  templateUrl: './job-post-card.html',
})
export class JobPostCard {
  protected readonly language = inject(LanguageService);

  readonly job = input.required<Job>();
  readonly editing = input(false);
  readonly editRequested = output<void>();
  readonly removed = output<void>();
  readonly saved = output<Job>();
  readonly cancelled = output<void>();

  protected readonly selects = JOB_SELECTS;

  protected readonly draft = linkedSignal(() => ({
    ...this.job(),
  }));

  protected readonly canSave = computed(
    () =>
      this.draft().title.trim() !== '' &&
      this.draft().location.trim() !== '',
  );

  protected readonly meta = computed(() => {
    const job = this.job();
    const labels = JOB_SELECTS.map((select) =>
      this.optionLabel(select, job[select.field]),
    );
    return [job.location, ...labels]
      .filter(Boolean)
      .join(' · ');
  });

  protected setField(
    field: TextField | JobSelectField,
    event: Event,
  ): void {
    const value = (event.target as HTMLInputElement).value;
    this.draft.update((draft) => ({
      ...draft,
      [field]: value,
    }));
  }

  protected setTags(tags: string[]): void {
    this.draft.update((draft) => ({ ...draft, tags }));
  }

  protected setBenefits(benefits: string[]): void {
    this.draft.update((draft) => ({ ...draft, benefits }));
  }

  protected submit(): void {
    if (!this.canSave()) {
      return;
    }
    const draft = this.draft();
    this.saved.emit({
      ...draft,
      title: draft.title.trim(),
      location: draft.location.trim(),
      salary: draft.salary.trim(),
      description: draft.description.trim(),
    });
  }

  private optionLabel(
    select: JobSelect,
    value: string,
  ): string {
    const option = select.options.find(
      (item) => item.value === value,
    );
    return option
      ? this.language.t(option.labelKey)
      : value;
  }
}
