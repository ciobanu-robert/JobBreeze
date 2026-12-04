export type SettingsSection =
  | 'account'
  | 'appearance'
  | 'security'
  | 'notifications'
  | 'privacy'
  | 'data';

export type PreferenceKey =
  | 'newMatches'
  | 'applicationUpdates'
  | 'jobRecommendations'
  | 'productNews'
  | 'newReports'
  | 'discoverable'
  | 'showPhone';

export type Preferences = Record<PreferenceKey, boolean>;
