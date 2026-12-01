import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  PreferenceKey,
  Preferences,
  SettingsSection,
} from '../../core/models/settings';
import { LanguageService } from '../../core/services/language.service';
import { SessionService } from '../../core/services/session.service';
import { ThemeService } from '../../core/services/theme.service';
import { DEMO_PREFERENCES } from '../../data/demo-settings';
import { PageLayout } from '../../shared/components/page-layout/page-layout';
import { PasswordField } from '../../shared/components/password-field/password-field';
import { SectionHeader } from '../../shared/components/section-header/section-header';
import { ToggleSwitch } from '../../shared/components/toggle-switch/toggle-switch';

interface SectionOption {
  key: SettingsSection;
  icon: string;
}

interface PreferenceOption {
  key: PreferenceKey;
  labelKey: string;
}

const SECTION_ICONS: Record<SettingsSection, string> = {
  account: '/assets/ui/mail.svg',
  appearance: '/assets/ui/palette.svg',
  security: '/assets/ui/shield.svg',
  notifications: '/assets/ui/bell.svg',
  privacy: '/assets/ui/lock.svg',
  data: '/assets/ui/download.svg',
};

const USER_SECTIONS: SettingsSection[] = [
  'account',
  'appearance',
  'security',
  'notifications',
  'privacy',
  'data',
];
const ADMIN_SECTIONS: SettingsSection[] = [
  'account',
  'security',
  'notifications',
  'appearance',
];

const option = (key: PreferenceKey): PreferenceOption => ({
  key,
  labelKey: `settings.${key}`,
});

const USER_NOTIFICATIONS = [
  option('newMatches'),
  option('applicationUpdates'),
  option('jobRecommendations'),
  option('productNews'),
];
const ADMIN_NOTIFICATIONS = [option('newReports')];
const PRIVACY = [
  option('discoverable'),
  option('showPhone'),
];

@Component({
  selector: 'app-settings',
  imports: [
    RouterLink,
    PageLayout,
    PasswordField,
    SectionHeader,
    ToggleSwitch,
  ],
  styleUrl: './settings.scss',
  templateUrl: './settings.html',
})
export class Settings {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly session = inject(SessionService);

  protected readonly preferences = signal<Preferences>(
    DEMO_PREFERENCES,
  );

  protected readonly sections = computed<SectionOption[]>(
    () =>
      (this.session.isAdmin()
        ? ADMIN_SECTIONS
        : USER_SECTIONS
      ).map((key) => ({ key, icon: SECTION_ICONS[key] })),
  );
  protected readonly activeSection =
    signal<SettingsSection>('account');
  protected readonly toggles = computed(() => {
    if (this.activeSection() === 'privacy') {
      return PRIVACY;
    }
    return this.session.isAdmin()
      ? ADMIN_NOTIFICATIONS
      : USER_NOTIFICATIONS;
  });

  protected toggle(key: PreferenceKey): void {
    this.preferences.update((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }
}
