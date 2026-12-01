import {
  Injectable,
  computed,
  signal,
} from '@angular/core';
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  Language,
  LanguageCode,
} from '../../i18n/languages';
import {
  readStorage,
  writeStorage,
} from '../../shared/utils/storage';

const STORAGE_KEY = 'jobbreeze-language';
const FILE_UNITS = ['B', 'KB', 'MB', 'GB'];

type Params = Record<string, string | number>;

function findLanguage(
  code: string | null,
): Language | undefined {
  return LANGUAGES.find(
    (language) => language.code === code,
  );
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly languages = LANGUAGES;

  readonly currentLanguage = signal<LanguageCode>(
    findLanguage(readStorage(STORAGE_KEY))?.code ??
      DEFAULT_LANGUAGE,
  );

  private readonly current = computed(() =>
    findLanguage(this.currentLanguage())!,
  );
  private readonly fallback = findLanguage(
    DEFAULT_LANGUAGE,
  )!;
  private readonly pluralRules = computed(
    () => new Intl.PluralRules(this.current().locale),
  );

  setLanguage(code: LanguageCode): void {
    this.currentLanguage.set(code);
    writeStorage(STORAGE_KEY, code);
  }

  t(key: string, params?: Params): string {
    const text =
      this.lookup(this.current(), key) ??
      this.lookup(this.fallback, key) ??
      key;
    return params
      ? text.replace(/\{(\w+)\}/g, (match, name: string) =>
          name in params ? String(params[name]) : match,
        )
      : text;
  }

  plural(key: string, count: number): string {
    const category = this.pluralRules().select(count);
    const pluralKey = this.has(`${key}.${category}`)
      ? `${key}.${category}`
      : `${key}.other`;
    return this.t(pluralKey, { count });
  }

  formatDate(
    value: string,
    options: Intl.DateTimeFormatOptions,
  ): string {
    return new Intl.DateTimeFormat(
      this.current().locale,
      options,
    ).format(new Date(value));
  }

  shortDate(value: string): string {
    return this.formatDate(value, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }

  dayMonth(value: string): string {
    return this.formatDate(value, {
      day: 'numeric',
      month: 'short',
    });
  }

  dateTime(value: string): string {
    return this.formatDate(value, {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  monthYear(value: string): string {
    return this.formatDate(`${value}-01`, {
      month: 'short',
      year: 'numeric',
    });
  }

  formatNumber(value: number): string {
    return value.toLocaleString(this.current().locale);
  }

  fileSize(bytes: number): string {
    let value = bytes;
    let unit = 0;
    while (value >= 1024 && unit < FILE_UNITS.length - 1) {
      value /= 1024;
      unit++;
    }
    const number = new Intl.NumberFormat(
      this.current().locale,
      {
        maximumFractionDigits: unit === 0 ? 0 : 1,
      },
    ).format(value);
    return `${number} ${FILE_UNITS[unit]}`;
  }

  private has(key: string): boolean {
    return this.lookup(this.current(), key) !== undefined;
  }

  private lookup(
    language: Language,
    key: string,
  ): string | undefined {
    return (
      language.translations as Record<string, string>
    )[key];
  }
}
