import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router';
import { filter, map } from 'rxjs';
import { AdminService } from '../../core/services/admin.service';
import { CandidateService } from '../../core/services/candidate.service';
import { JobService } from '../../core/services/job.service';
import { LanguageService } from '../../core/services/language.service';
import { SessionService } from '../../core/services/session.service';
import { BrandLogo } from '../../shared/components/brand-logo/brand-logo';

interface NavItem {
  icon: string;
  labelKey: string;
  route: string;
  also?: string[];
  badge?: () => number;
}

const SEEKER_NAV: NavItem[] = [
  {
    icon: '/assets/navigation/compass.svg',
    labelKey: 'nav.browse',
    route: '/browse',
  },
  {
    icon: '/assets/communication/inbox.svg',
    labelKey: 'nav.applications',
    route: '/applications',
  },
  {
    icon: '/assets/communication/message-square.svg',
    labelKey: 'nav.messages',
    route: '/messages',
  },
  {
    icon: '/assets/communication/bot.svg',
    labelKey: 'nav.jobbyAi',
    route: '/jobby',
  },
  {
    icon: '/assets/jobs/user.svg',
    labelKey: 'nav.profile',
    route: '/profile',
    also: ['/settings'],
  },
];

const COMPANY_NAV: NavItem[] = SEEKER_NAV.map((item) =>
  item.route === '/browse'
    ? { ...item, labelKey: 'nav.candidates' }
    : item.route === '/applications'
      ? {
          ...item,
          icon: '/assets/ui/check.svg',
          labelKey: 'nav.shortlisted',
        }
      : item,
);

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterLink, RouterOutlet, BrandLogo],
  styleUrl: './dashboard-shell.scss',
  templateUrl: './dashboard-shell.html',
})
export class DashboardShell {
  protected readonly language = inject(LanguageService);
  protected readonly session = inject(SessionService);
  private readonly admin = inject(AdminService);
  private readonly jobService = inject(JobService);
  private readonly candidateService = inject(
    CandidateService,
  );
  private readonly router = inject(Router);

  private readonly adminNav: NavItem[] = [
    {
      icon: '/assets/navigation/layout-dashboard.svg',
      labelKey: 'nav.adminDashboard',
      route: '/admin',
    },
    {
      icon: '/assets/ui/shield.svg',
      labelKey: 'nav.adminModeration',
      route: '/admin/moderation',
      badge: () => this.admin.pendingJobs().length,
    },
    {
      icon: '/assets/ui/flag.svg',
      labelKey: 'nav.adminReports',
      route: '/admin/reports',
      badge: () => this.admin.openReports().length,
    },
    {
      icon: '/assets/jobs/users.svg',
      labelKey: 'nav.adminUsers',
      route: '/admin/users',
    },
    {
      icon: '/assets/communication/bot.svg',
      labelKey: 'nav.adminJobby',
      route: '/admin/jobby',
    },
    {
      icon: '/assets/ui/settings.svg',
      labelKey: 'nav.adminSettings',
      route: '/admin/settings',
    },
  ];

  protected readonly navItems = computed(() =>
    this.session.isAdmin()
      ? this.adminNav
      : this.withSavedBadge(
          this.session.isCompany() ? COMPANY_NAV : SEEKER_NAV,
        ),
  );

  private withSavedBadge(items: NavItem[]): NavItem[] {
    return items.map((item) =>
      item.route === '/applications'
        ? {
            ...item,
            badge: () =>
              this.session.isCompany()
                ? this.candidateService.saved().length
                : this.jobService.savedJobs().length,
          }
        : item,
    );
  }

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  constructor() {
    const classes = ['dashboard-shell-active'];
    afterNextRender(() => {
      document.documentElement.classList.add(...classes);
      document.body.classList.add(...classes);
    });
    inject(DestroyRef).onDestroy(() => {
      globalThis.document?.documentElement.classList.remove(
        ...classes,
      );
      globalThis.document?.body.classList.remove(
        ...classes,
      );
    });
  }

  protected isActive(item: NavItem): boolean {
    const path = this.url().split(/[?#]/)[0];
    return [item.route, ...(item.also ?? [])].some(
      (route) =>
        route === '/admin'
          ? path === route
          : path === route || path.startsWith(`${route}/`),
    );
  }

  protected signOut(): void {
    this.router.navigateByUrl('/login');
  }
}
