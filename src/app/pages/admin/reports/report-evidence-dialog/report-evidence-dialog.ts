import {
  Component,
  HostListener,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { ReportEvidence } from '../../../../models/admin';
import { LanguageService } from '../../../../services/language.service';
import { ThemeService } from '../../../../services/theme.service';
import { formatDate } from '../../../../utils/date-format';

/** Read-only view of the content a report is about. */
@Component({
  selector: 'app-report-evidence-dialog',
  styleUrl: './report-evidence-dialog.scss',
  templateUrl: './report-evidence-dialog.html',
})
export class ReportEvidenceDialog {
  readonly evidence = input<ReportEvidence | null>(null);
  readonly title = input('');
  readonly closed = output<void>();

  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);

  protected readonly listingFacts = computed(() => {
    const evidence = this.evidence();
    if (evidence?.kind !== 'listing') {
      return [];
    }
    const { job } = evidence;
    return [
      job.location,
      job.workType,
      job.contract,
      job.seniority,
      job.salary,
    ].filter((fact) => fact.trim());
  });

  protected dateTime(value: string): string {
    return formatDate(value, this.language.currentLanguage(), {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  protected close(): void {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.evidence()) {
      this.close();
    }
  }
}
