import { Component, inject, signal } from '@angular/core';
import { DashboardShell } from '../../../components/dashboard-shell/dashboard-shell';
import { PasswordField } from '../../../components/password-field/password-field';
import { ProfileSectionHeader } from '../../../components/profile-section-header/profile-section-header';
import { ToggleSwitch } from '../../../components/toggle-switch/toggle-switch';
import { AdminService } from '../../../services/admin.service';
import { LanguageService } from '../../../services/language.service';
import { SessionService } from '../../../services/session.service';
import { ThemeService } from '../../../services/theme.service';

type Section = 'account' | 'security' | 'notifications' | 'appearance';

interface SectionOption {
  key: Section;
  icon: string;
  labelKey: string;
}

const SECTIONS: SectionOption[] = [
  {
    key: 'account',
    icon: '/assets/ui/mail.svg',
    labelKey: 'settings.navAccount',
  },
  {
    key: 'security',
    icon: '/assets/ui/shield.svg',
    labelKey: 'settings.navSecurity',
  },
  {
    key: 'notifications',
    icon: '/assets/ui/bell.svg',
    labelKey: 'settings.navNotifications',
  },
  {
    key: 'appearance',
    icon: '/assets/ui/palette.svg',
    labelKey: 'settings.navAppearance',
  },
];

const ADMIN_EMAIL = 'admin@jobbreeze.app';

@Component({
  selector: 'app-admin-settings',
  imports: [
    DashboardShell,
    PasswordField,
    ProfileSectionHeader,
    ToggleSwitch,
  ],
  styleUrls: [
    '../../settings/settings.scss',
    './admin-settings.scss',
  ],
  templateUrl: './admin-settings.html',
})
export class AdminSettings {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly session = inject(SessionService);
  private readonly admin = inject(AdminService);

  protected readonly sections = SECTIONS;
  protected readonly email = ADMIN_EMAIL;
  protected readonly settings = this.admin.settings;
  protected readonly activeSection = signal<Section>('account');

  protected toggleReportEmails(): void {
    this.admin.updateSettings({
      notifyNewReports: !this.settings().notifyNewReports,
    });
  }

  protected setTheme(dark: boolean): void {
    if (this.theme.isDarkTheme() !== dark) {
      this.theme.toggleTheme();
    }
  }
}
