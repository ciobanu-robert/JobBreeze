import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-layout',
  styleUrl: './page-layout.scss',
  templateUrl: './page-layout.html',
})
export class PageLayout {
  readonly heading = input.required<string>();
  readonly subheading = input('');
  readonly width = input<'narrow' | 'wide'>('narrow');
}
