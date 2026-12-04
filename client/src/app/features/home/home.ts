import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { PageShell } from '../../layout/page-shell/page-shell';
import { JobCardStack } from './job-card-stack/job-card-stack';

@Component({
  selector: 'app-home',
  imports: [RouterLink, PageShell, JobCardStack],
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly language = inject(LanguageService);
}
