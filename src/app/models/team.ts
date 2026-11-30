export type TeamPermission =
  | 'jobs.create'
  | 'jobs.edit'
  | 'jobs.delete'
  | 'candidates.view'
  | 'candidates.message'
  | 'candidates.decide'
  | 'company.edit'
  | 'team.manage';

export type MemberStatus = 'active' | 'invited' | 'suspended';

export interface TeamMember {
  id: string;
  fullName: string;
  email: string;
  title: string;
  /** The account owner always has every permission and can't be edited. */
  isOwner: boolean;
  permissions: TeamPermission[];
  /** When false, the member only works on `jobIds`. */
  allJobs: boolean;
  jobIds: string[];
  status: MemberStatus;
  invitedAt: string;
  lastActiveAt: string | null;
}

export interface PermissionGroup {
  key: string;
  permissions: TeamPermission[];
}

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    key: 'jobs',
    permissions: ['jobs.create', 'jobs.edit', 'jobs.delete'],
  },
  {
    key: 'candidates',
    permissions: [
      'candidates.view',
      'candidates.message',
      'candidates.decide',
    ],
  },
  {
    key: 'company',
    permissions: ['company.edit', 'team.manage'],
  },
];

export const ALL_PERMISSIONS: TeamPermission[] =
  PERMISSION_GROUPS.flatMap((group) => group.permissions);
