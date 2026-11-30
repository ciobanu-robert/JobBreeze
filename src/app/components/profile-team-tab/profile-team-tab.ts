import {
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Job } from '../../models/job';
import {
  ALL_PERMISSIONS,
  MemberStatus,
  TeamMember,
} from '../../models/team';
import { CompanyTeamService } from '../../services/company-team.service';
import { LanguageService } from '../../services/language.service';
import { ProfileSectionHeader } from '../profile-section-header/profile-section-header';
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
const NOTICE_MS = 4000;

@Component({
  selector: 'app-profile-team-tab',
  imports: [ProfileSectionHeader, TeamMemberDialog],
  styleUrl: './profile-team-tab.scss',
  templateUrl: './profile-team-tab.html',
})
export class ProfileTeamTab {
  protected readonly language = inject(LanguageService);
  protected readonly team = inject(CompanyTeamService);

  readonly jobs = input<Job[]>([]);
  readonly companyDomain = input('');

  protected readonly statusFilters = STATUS_FILTERS;

  protected readonly query = signal('');
  protected readonly statusFilter = signal<StatusFilter>('all');
  protected readonly dialogOpen = signal(false);
  protected readonly editing = signal<TeamMember | null>(null);
  protected readonly confirmRemoveId = signal<string | null>(
    null,
  );
  protected readonly notice = signal<string | null>(null);
  private noticeTimer?: ReturnType<typeof setTimeout>;

  protected readonly filteredMembers = computed(() => {
    const query = this.query().trim().toLowerCase();
    const status = this.statusFilter();
    return this.team
      .members()
      .filter(
        (member) =>
          (status === 'all' || member.status === status) &&
          (!query ||
            member.fullName.toLowerCase().includes(query) ||
            member.email.toLowerCase().includes(query) ||
            member.title.toLowerCase().includes(query)),
      );
  });

  protected readonly statusCounts = computed(() => {
    const counts: Record<StatusFilter, number> = {
      all: 0,
      active: 0,
      invited: 0,
      suspended: 0,
    };
    for (const member of this.team.members()) {
      counts.all++;
      counts[member.status]++;
    }
    return counts;
  });

  protected initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  protected permissionSummary(member: TeamMember): string {
    if (member.permissions.length === ALL_PERMISSIONS.length) {
      return this.language.t('team.fullAccess');
    }
    return this.language
      .t('team.permissionCount')
      .replace('{count}', String(member.permissions.length));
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
      suspend ? 'team.noticeSuspended' : 'team.noticeReactivated',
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
    this.notice.set(
      this.language.t(key).replace('{value}', value),
    );
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(
      () => this.notice.set(null),
      NOTICE_MS,
    );
  }
}
