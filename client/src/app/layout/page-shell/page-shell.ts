import { Component } from '@angular/core';
import { Header } from '../header/header';

@Component({
  selector: 'app-page-shell',
  imports: [Header],
  styleUrl: './page-shell.scss',
  template: `
    <app-header></app-header>
    <ng-content></ng-content>
  `,
})
export class PageShell {}
