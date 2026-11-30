import { Injectable, computed, signal } from '@angular/core';
import { CompanyRecruiter } from '../models/company';
import { ALL_PERMISSIONS, TeamMember } from '../models/team';
import { DEMO_TEAM } from '../pages/profile/demo-team';

const CURRENT_MEMBER_ID = 'member-owner';

@Injectable({ providedIn: 'root' })
export class CompanyTeamService {
  private readonly membersStore =
    signal<TeamMember[]>(DEMO_TEAM);

  readonly members = this.membersStore.asReadonly();
  readonly currentMemberId = CURRENT_MEMBER_ID;

  readonly currentMember = computed(() =>
    this.members().find(
      (member) => member.id === CURRENT_MEMBER_ID,
    ),
  );

  readonly canManage = computed(
    () =>
      this.currentMember()?.permissions.includes(
        'team.manage',
      ) ?? false,
  );

  /** Starts a fresh team whose only member is the onboarding recruiter. */
  startTeam(owner: CompanyRecruiter): void {
    const today = new Date().toISOString().slice(0, 10);
    this.membersStore.set([
      {
        id: CURRENT_MEMBER_ID,
        fullName: owner.fullName,
        email: owner.email.trim().toLowerCase(),
        title: owner.role,
        isOwner: true,
        permissions: ALL_PERMISSIONS,
        allJobs: true,
        jobIds: [],
        status: 'active',
        invitedAt: today,
        lastActiveAt: today,
      },
    ]);
  }

  emailTaken(email: string, exceptId?: string): boolean {
    const normalized = email.trim().toLowerCase();
    return this.members().some(
      (member) =>
        member.id !== exceptId &&
        member.email.toLowerCase() === normalized,
    );
  }

  invite(
    member: Omit<
      TeamMember,
      'id' | 'isOwner' | 'status' | 'invitedAt' | 'lastActiveAt'
    >,
  ): void {
    this.membersStore.update((members) => [
      ...members,
      {
        ...member,
        id: `member-${Date.now()}`,
        isOwner: false,
        status: 'invited',
        invitedAt: new Date().toISOString().slice(0, 10),
        lastActiveAt: null,
      },
    ]);
  }

  update(updated: TeamMember): void {
    this.patch(updated.id, () => updated);
  }

  setSuspended(id: string, suspended: boolean): void {
    this.patch(id, (member) => ({
      ...member,
      status: suspended
        ? 'suspended'
        : member.lastActiveAt
          ? 'active'
          : 'invited',
    }));
  }

  resendInvite(id: string): void {
    this.patch(id, (member) => ({
      ...member,
      invitedAt: new Date().toISOString().slice(0, 10),
    }));
  }

  remove(id: string): void {
    this.membersStore.update((members) =>
      members.filter(
        (member) =>
          member.id !== id || member.isOwner,
      ),
    );
  }

  private patch(
    id: string,
    change: (member: TeamMember) => TeamMember,
  ): void {
    this.membersStore.update((members) =>
      members.map((member) =>
        member.id === id && !member.isOwner
          ? change(member)
          : member,
      ),
    );
  }
}
