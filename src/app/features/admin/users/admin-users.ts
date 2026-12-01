import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  AdminUser,
  AdminUserRole,
  AdminUserStatus,
} from '../../../core/models/admin';
import { AdminService } from '../../../core/services/admin.service';
import { LanguageService } from '../../../core/services/language.service';
import { DecisionForm } from '../../../shared/components/decision-form/decision-form';
import {
  FilterOption,
  FilterTabs,
} from '../../../shared/components/filter-tabs/filter-tabs';
import { PageLayout } from '../../../shared/components/page-layout/page-layout';
import { SearchInput } from '../../../shared/components/search-input/search-input';
import {
  countBy,
  matchesQuery,
} from '../../../shared/utils/collections';
import { initials } from '../../../shared/utils/text';

type RoleFilter = AdminUserRole | 'all';
type StatusFilter = AdminUserStatus | 'all';
type UserAction = 'warn' | 'suspend7' | 'suspend30' | 'ban';

const ROLE_FILTERS: RoleFilter[] = [
  'all',
  'seeker',
  'company',
];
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
  imports: [
    PageLayout,
    FilterTabs,
    SearchInput,
    DecisionForm,
  ],
  styleUrls: ['../admin.scss', './admin-users.scss'],
  templateUrl: './admin-users.html',
})
export class AdminUsers {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly statusTones = STATUS_TONES;
  protected readonly initials = initials;
  protected readonly roleFilter = signal<RoleFilter>('all');
  protected readonly statusFilter =
    signal<StatusFilter>('all');
  protected readonly query = signal('');
  protected readonly expandedId = signal<string | null>(
    null,
  );
  protected readonly pendingAction =
    signal<UserAction | null>(null);

  protected readonly roleOptions = computed<
    FilterOption<RoleFilter>[]
  >(() => {
    const users = this.admin.users();
    const counts = countBy(
      users,
      ROLE_FILTERS,
      (user) => user.role,
    );
    return ROLE_FILTERS.map((role) => ({
      value: role,
      label: this.language.t(`admin.roleFilter.${role}`),
      count: role === 'all' ? users.length : counts[role],
    }));
  });

  protected readonly statusOptions = computed<
    FilterOption<StatusFilter>[]
  >(() =>
    STATUS_FILTERS.map((status) => ({
      value: status,
      label: this.language.t(`admin.userStatus.${status}`),
    })),
  );

  protected readonly users = computed(() =>
    this.admin
      .users()
      .filter(
        (user) =>
          (this.roleFilter() === 'all' ||
            user.role === this.roleFilter()) &&
          (this.statusFilter() === 'all' ||
            user.status === this.statusFilter()) &&
          matchesQuery(this.query(), user.name, user.email),
      )
      .sort((a, b) => b.reportsCount - a.reportsCount),
  );

  protected toggle(user: AdminUser): void {
    this.expandedId.update((id) =>
      id === user.id ? null : user.id,
    );
    this.pendingAction.set(null);
  }

  protected confirmAction(
    user: AdminUser,
    note: string,
  ): void {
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
