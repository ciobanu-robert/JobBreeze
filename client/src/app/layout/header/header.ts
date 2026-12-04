import { Component } from '@angular/core';
import { BrandLogo } from '../../shared/components/brand-logo/brand-logo';
import { LanguagePicker } from '../../shared/components/language-picker/language-picker';
import { ThemeToggle } from '../../shared/components/theme-toggle/theme-toggle';

@Component({
  selector: 'app-header',
  imports: [BrandLogo, LanguagePicker, ThemeToggle],
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {}
