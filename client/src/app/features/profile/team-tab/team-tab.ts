import {
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Job } from '../../../core/models/job';
import {
  ALL_PERMISSIONS,
  MemberStatus,
  TeamMember,
} from '../../../core/models/team';
import { CompanyTeamService } from '../../../core/services/company-team.service';
import { LanguageService } from '../../../core/services/language.service';
import {
  FilterOption,
  FilterTabs,
} from '../../../shared/components/filter-tabs/filter-tabs';
import { SearchInput } from '../../../shared/components/search-input/search-input';
import { SectionHeader } from '../../../shared/components/section-header/section-header';
import {
  countBy,
  matchesQuery,
} from '../../../shared/utils/collections';
import { initials } from '../../../shared/utils/text';
import {
  TeamMemberDialog,
  TeamMemberDraft,
} from '../team-member-dialog/team-member-dialog';

type StatusFilter = MemberStatus | 'all';

const STATUS_FILTERS: StatusFilter[] = [
  'all',
  'active',
  'invited',
  'suspended',
];
const STATUS_TONES: Record<MemberStatus, string> = {
  active: 'tone-success',
  invited: 'tone-warning',
  suspended: 'tone-danger',
};
const NOTICE_MS = 4000;

@Component({
  selector: 'app-team-tab',
  imports: [
    SectionHeader,
    SearchInput,
    FilterTabs,
    TeamMemberDialog,
  ],
  styleUrl: './team-tab.scss',
  templateUrl: './team-tab.html',
})
export class TeamTab {
  protected readonly language = inject(LanguageService);
  protected readonly team = inject(CompanyTeamService);

  readonly jobs = input<Job[]>([]);
  readonly companyDomain = input('');

  protected readonly initials = initials;
  protected readonly statusTones = STATUS_TONES;

  protected readonly query = signal('');
  protected readonly statusFilter =
    signal<StatusFilter>('all');
  protected readonly dialogOpen = signal(false);
  protected readonly editing = signal<TeamMember | null>(
    null,
  );
  protected readonly confirmRemoveId = signal<
    string | null
  >(null);
  protected readonly notice = signal<string | null>(null);
  private noticeTimer?: ReturnType<typeof setTimeout>;

  protected readonly filteredMembers = computed(() =>
    this.team
      .members()
      .filter(
        (member) =>
          (this.statusFilter() === 'all' ||
            member.status === this.statusFilter()) &&
          matchesQuery(
            this.query(),
            member.fullName,
            member.email,
            member.title,
          ),
      ),
  );

  protected readonly statusOptions = computed<
    FilterOption<StatusFilter>[]
  >(() => {
    const members = this.team.members();
    const counts = countBy(
      members,
      STATUS_FILTERS,
      (member) => member.status,
    );
    return STATUS_FILTERS.map((status) => ({
      value: status,
      label: this.language.t(`team.status.${status}`),
      count:
        status === 'all' ? members.length : counts[status],
    }));
  });

  protected permissionSummary(member: TeamMember): string {
    if (
      member.permissions.length === ALL_PERMISSIONS.length
    ) {
      return this.language.t('team.fullAccess');
    }
    return this.language.t('team.permissionCount', {
      count: member.permissions.length,
    });
  }

  protected permissionList(member: TeamMember): string {
    return member.permissions
      .map((permission) =>
        this.language.t('team.perm.' + permission),
      )
      .join(', ');
  }

  protected canEdit(member: TeamMember): boolean {
    return (
      this.team.canManage() &&
      !member.isOwner &&
      member.id !== this.team.currentMemberId
    );
  }

  protected jobAccess(member: TeamMember): string {
    if (member.allJobs) {
      return this.language.t('team.allJobs');
    }
    const titles = this.jobs()
      .filter((job) => member.jobIds.includes(job.id))
      .map((job) => job.title);
    return titles.length
      ? titles.join(', ')
      : this.language.t('team.noJobsAssigned');
  }

  protected openInvite(): void {
    this.editing.set(null);
    this.dialogOpen.set(true);
  }

  protected openEdit(member: TeamMember): void {
    this.editing.set(member);
    this.dialogOpen.set(true);
  }

  protected closeDialog(): void {
    this.dialogOpen.set(false);
  }

  protected save(draft: TeamMemberDraft): void {
    const editing = this.editing();
    if (editing) {
      this.team.update({ ...editing, ...draft });
      this.showNotice('team.noticeUpdated', draft.fullName);
    } else {
      this.team.invite(draft);
      this.showNotice('team.noticeInvited', draft.email);
    }
    this.dialogOpen.set(false);
  }

  protected toggleSuspended(member: TeamMember): void {
    const suspend = member.status !== 'suspended';
    this.team.setSuspended(member.id, suspend);
    this.showNotice(
      suspend
        ? 'team.noticeSuspended'
        : 'team.noticeReactivated',
      member.fullName,
    );
  }

  protected resend(member: TeamMember): void {
    this.team.resendInvite(member.id);
    this.showNotice('team.noticeResent', member.email);
  }

  protected remove(member: TeamMember): void {
    this.team.remove(member.id);
    this.confirmRemoveId.set(null);
    this.showNotice('team.noticeRemoved', member.fullName);
  }

  private showNotice(key: string, value: string): void {
    this.notice.set(this.language.t(key, { value }));
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(
      () => this.notice.set(null),
      NOTICE_MS,
    );
  }
}
