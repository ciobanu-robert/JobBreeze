import { Component, computed, inject, signal } from '@angular/core';
import { DashboardShell } from '../../../components/dashboard-shell/dashboard-shell';
import {
  AdminUser,
  AdminUserRole,
  AdminUserStatus,
} from '../../../models/admin';
import { AdminService } from '../../../services/admin.service';
import { LanguageService } from '../../../services/language.service';

type RoleFilter = AdminUserRole | 'all';
type StatusFilter = AdminUserStatus | 'all';
type UserAction = 'warn' | 'suspend7' | 'suspend30' | 'ban';

const ROLE_FILTERS: RoleFilter[] = ['all', 'seeker', 'company'];
const STATUS_FILTERS: StatusFilter[] = [
  'all',
  'active',
  'warned',
  'suspended',
  'banned',
];
const STATUS_TONES: Record<AdminUserStatus, string> = {
  active: 'tone-success',
  warned: 'tone-warning',
  suspended: 'tone-danger',
  banned: 'tone-danger',
};

@Component({
  selector: 'app-admin-users',
  imports: [DashboardShell],
  styleUrls: ['../admin-page.scss', './admin-users.scss'],
  templateUrl: './admin-users.html',
})
export class AdminUsers {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly roleFilters = ROLE_FILTERS;
  protected readonly statusFilters = STATUS_FILTERS;
  protected readonly statusTones = STATUS_TONES;

  protected readonly roleFilter = signal<RoleFilter>('all');
  protected readonly statusFilter = signal<StatusFilter>('all');
  protected readonly query = signal('');
  protected readonly expandedId = signal<string | null>(null);
  protected readonly pendingAction = signal<UserAction | null>(null);
  protected readonly note = signal('');

  protected readonly roleCounts = computed(() => {
    const counts: Record<RoleFilter, number> = {
      all: 0,
      seeker: 0,
      company: 0,
    };
    for (const user of this.admin.users()) {
      counts.all++;
      counts[user.role]++;
    }
    return counts;
  });

  protected readonly users = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.admin
      .users()
      .filter(
        (user) =>
          (this.roleFilter() === 'all' ||
            user.role === this.roleFilter()) &&
          (this.statusFilter() === 'all' ||
            user.status === this.statusFilter()) &&
          (!query ||
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query)),
      )
      .sort((a, b) => b.reportsCount - a.reportsCount);
  });

  protected initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  protected toggle(user: AdminUser): void {
    this.expandedId.update((id) => (id === user.id ? null : user.id));
    this.pendingAction.set(null);
  }

  protected startAction(action: UserAction): void {
    this.pendingAction.set(action);
    this.note.set('');
  }

  protected confirmAction(user: AdminUser): void {
    const note = this.note().trim();
    switch (this.pendingAction()) {
      case 'warn':
        this.admin.warnUser(user.id, note);
        break;
      case 'suspend7':
        this.admin.suspendUser(user.id, 7, note);
        break;
      case 'suspend30':
        this.admin.suspendUser(user.id, 30, note);
        break;
      case 'ban':
        this.admin.banUser(user.id, note);
        break;
    }
    this.pendingAction.set(null);
  }

  protected reactivate(user: AdminUser): void {
    this.admin.reactivateUser(user.id);
  }
}
