import {
  Component,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  input,
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { BrandLogo } from '../brand-logo/brand-logo';
import { LanguageService } from '../../services/language.service';
import { ThemeService } from '../../services/theme.service';
import { SessionService } from '../../services/session.service';
import { AdminService } from '../../services/admin.service';

export type DashboardNavKey =
  | 'browse'
  | 'applications'
  | 'messages'
  | 'jobbyAi'
  | 'profile'
  | 'adminDashboard'
  | 'adminModeration'
  | 'adminReports'
  | 'adminUsers'
  | 'adminSettings';

interface DashboardNavItem {
  key: DashboardNavKey;
  icon: string;
  labelKey: string;
  route: string | null;
  badge?: number;
  company?: Partial<
    Pick<DashboardNavItem, 'icon' | 'labelKey' | 'route'>
  >;
}

const NAV_ITEMS: DashboardNavItem[] = [
  {
    key: 'browse',
    icon: '/assets/navigation/compass.svg',
    labelKey: 'nav.browse',
    route: '/browse',
    company: { labelKey: 'nav.candidates' },
  },
  {
    key: 'applications',
    icon: '/assets/communication/inbox.svg',
    labelKey: 'nav.applications',
    route: '/applications',
    company: {
      icon: '/assets/ui/check.svg',
      labelKey: 'nav.shortlisted',
    },
  },
  {
    key: 'messages',
    icon: '/assets/communication/message-square.svg',
    labelKey: 'nav.messages',
    route: '/messages',
  },
  {
    key: 'jobbyAi',
    icon: '/assets/communication/bot.svg',
    labelKey: 'nav.jobbyAi',
    route: '/jobby',
  },
  {
    key: 'profile',
    icon: '/assets/jobs/user.svg',
    labelKey: 'nav.profile',
    route: '/profile',
  },
];

const ADMIN_NAV_ITEMS: DashboardNavItem[] = [
  {
    key: 'adminDashboard',
    icon: '/assets/navigation/layout-dashboard.svg',
    labelKey: 'nav.adminDashboard',
    route: '/admin',
  },
  {
    key: 'adminModeration',
    icon: '/assets/ui/shield.svg',
    labelKey: 'nav.adminModeration',
    route: '/admin/moderation',
  },
  {
    key: 'adminReports',
    icon: '/assets/ui/flag.svg',
    labelKey: 'nav.adminReports',
    route: '/admin/reports',
  },
  {
    key: 'adminUsers',
    icon: '/assets/jobs/users.svg',
    labelKey: 'nav.adminUsers',
    route: '/admin/users',
  },
  {
    key: 'adminSettings',
    icon: '/assets/ui/settings.svg',
    labelKey: 'nav.adminSettings',
    route: '/admin/settings',
  },
];

@Component({
  imports: [RouterLink, BrandLogo],
  selector: 'app-dashboard-shell',
  styleUrl: './dashboard-shell.scss',
  templateUrl: './dashboard-shell.html',
})
export class DashboardShell implements OnDestroy {
  readonly activeKey = input<DashboardNavKey>('browse');
  readonly fullBleed = input(false);

  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly session = inject(SessionService);
  private readonly admin = inject(AdminService);
  protected readonly navItems = computed(() =>
    this.session.isAdmin()
      ? ADMIN_NAV_ITEMS.map((item) => ({
          ...item,
          badge:
            item.key === 'adminModeration'
              ? this.admin.pendingJobs().length
              : item.key === 'adminReports'
                ? this.admin.openReports().length
                : undefined,
        }))
      : this.session.isCompany()
      ? NAV_ITEMS.map((item) => ({
          ...item,
          ...item.company,
        }))
      : NAV_ITEMS,
  );

  constructor() {
    afterNextRender(() => {
      document.documentElement.classList.add(
        'dashboard-shell-active',
      );
      document.body.classList.add('dashboard-shell-active');
    });
  }

  ngOnDestroy(): void {
    if (typeof document === 'undefined') {
      return;
    }
    document.documentElement.classList.remove(
      'dashboard-shell-active',
    );
    document.body.classList.remove(
      'dashboard-shell-active',
    );
  }
}
