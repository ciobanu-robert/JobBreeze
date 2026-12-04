import { en } from './en';
import { ro } from './ro';

export const LANGUAGES = [
  {
    code: 'en',
    label: 'English',
    locale: 'en-GB',
    flag: '/assets/flags/gb.svg',
    translations: en,
  },
  {
    code: 'ro',
    label: 'Română',
    locale: 'ro-RO',
    flag: '/assets/flags/ro.svg',
    translations: ro,
  },
] as const;

export type Language = (typeof LANGUAGES)[number];
export type LanguageCode = Language['code'];

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
