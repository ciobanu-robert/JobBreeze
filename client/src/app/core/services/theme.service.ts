import { Injectable, effect, signal } from '@angular/core';
import {
  readStorage,
  writeStorage,
} from '../../shared/utils/storage';

const STORAGE_KEY = 'jobbreeze-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDarkTheme = signal(
    readStorage(STORAGE_KEY) !== 'light',
  );

  constructor() {
    effect(() => {
      globalThis.document?.documentElement.classList.toggle(
        'dark-theme',
        this.isDarkTheme(),
      );
    });
  }

  setDark(dark: boolean): void {
    this.isDarkTheme.set(dark);
    writeStorage(STORAGE_KEY, dark ? 'dark' : 'light');
  }

  toggleTheme(): void {
    this.setDark(!this.isDarkTheme());
  }
}
