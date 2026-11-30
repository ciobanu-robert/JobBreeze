import {
  Component,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Job } from '../../models/job';
import {
  ALL_PERMISSIONS,
  PERMISSION_GROUPS,
  TeamMember,
  TeamPermission,
} from '../../models/team';
import { CompanyTeamService } from '../../services/company-team.service';
import { LanguageService } from '../../services/language.service';
import { ToggleSwitch } from '../toggle-switch/toggle-switch';

export type TeamMemberDraft = Pick<
  TeamMember,
  | 'fullName'
  | 'email'
  | 'title'
  | 'permissions'
  | 'allJobs'
  | 'jobIds'
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_PERMISSIONS: TeamPermission[] = [
  'candidates.view',
];

@Component({
  selector: 'app-team-member-dialog',
  imports: [ToggleSwitch],
  styleUrl: './team-member-dialog.scss',
  templateUrl: './team-member-dialog.html',
})
export class TeamMemberDialog {
  protected readonly language = inject(LanguageService);
  private readonly team = inject(CompanyTeamService);

  readonly open = input(false);
  /** The member being edited; null opens the dialog in invite mode. */
  readonly member = input<TeamMember | null>(null);
  readonly jobs = input<Job[]>([]);
  readonly companyDomain = input('');
  readonly closed = output<void>();
  readonly saved = output<TeamMemberDraft>();

  protected readonly permissionGroups = PERMISSION_GROUPS;

  protected readonly fullName = signal('');
  protected readonly email = signal('');
  protected readonly title = signal('');
  protected readonly permissions = signal<TeamPermission[]>(
    [],
  );
  protected readonly allJobs = signal(true);
  protected readonly jobIds = signal<string[]>([]);

  protected readonly isEdit = computed(
    () => this.member() !== null,
  );

  protected readonly emailError = computed(() => {
    const email = this.email().trim();
    if (!email) {
      return null;
    }
    if (!EMAIL_PATTERN.test(email)) {
      return 'team.emailInvalid';
    }
    if (this.team.emailTaken(email, this.member()?.id)) {
      return 'team.emailTaken';
    }
    return null;
  });

  protected readonly externalDomain = computed(() => {
    const domain = this.companyDomain();
    const email = this.email().trim().toLowerCase();
    return (
      !!domain &&
      EMAIL_PATTERN.test(email) &&
      !email.endsWith(`@${domain}`) &&
      !email.endsWith(`.${domain}`)
    );
  });

  protected readonly allSelected = computed(
    () => this.permissions().length === ALL_PERMISSIONS.length,
  );

  protected readonly canSave = computed(
    () =>
      this.fullName().trim().length > 0 &&
      EMAIL_PATTERN.test(this.email().trim()) &&
      !this.emailError() &&
      this.permissions().length > 0 &&
      (this.allJobs() || this.jobIds().length > 0),
  );

  constructor() {
    effect(() => {
      if (!this.open()) {
        return;
      }
      const member = this.member();
      this.fullName.set(member?.fullName ?? '');
      this.email.set(member?.email ?? '');
      this.title.set(member?.title ?? '');
      this.permissions.set(
        member?.permissions ?? DEFAULT_PERMISSIONS,
      );
      this.allJobs.set(member?.allJobs ?? true);
      this.jobIds.set(member?.jobIds ?? []);
    });
  }

  protected toggleAll(): void {
    this.permissions.set(
      this.allSelected() ? [] : ALL_PERMISSIONS,
    );
  }

  protected hasPermission(permission: TeamPermission): boolean {
    return this.permissions().includes(permission);
  }

  protected togglePermission(permission: TeamPermission): void {
    this.permissions.update((current) =>
      current.includes(permission)
        ? current.filter((item) => item !== permission)
        : [...current, permission],
    );
  }

  protected toggleJob(id: string): void {
    this.jobIds.update((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  protected submit(): void {
    if (!this.canSave()) {
      return;
    }
    this.saved.emit({
      fullName: this.fullName().trim(),
      email: this.email().trim().toLowerCase(),
      title: this.title().trim(),
      permissions: this.permissions(),
      allJobs: this.allJobs(),
      jobIds: this.allJobs() ? [] : this.jobIds(),
    });
  }

  protected close(): void {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) {
      this.close();
    }
  }
}
