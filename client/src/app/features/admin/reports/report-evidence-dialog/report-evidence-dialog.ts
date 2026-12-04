import {
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { ReportEvidence } from '../../../../core/models/admin';
import { ChatMessage } from '../../../../core/models/conversation';
import { LanguageService } from '../../../../core/services/language.service';
import { MessageBubble } from '../../../../shared/chat/message-bubble/message-bubble';
import { cardFacts } from '../../../../shared/components/profile-details/card-facts';
import { Dialog } from '../../../../shared/components/dialog/dialog';
import { ProfileDetails } from '../../../../shared/components/profile-details/profile-details';

@Component({
  selector: 'app-report-evidence-dialog',
  imports: [Dialog, ProfileDetails, MessageBubble],
  styleUrl: './report-evidence-dialog.scss',
  templateUrl: './report-evidence-dialog.html',
})
export class ReportEvidenceDialog {
  readonly evidence = input<ReportEvidence | null>(null);
  readonly heading = input('');
  readonly closed = output<void>();

  protected readonly language = inject(LanguageService);

  protected readonly chat = computed(() => {
    const evidence = this.evidence();
    return evidence?.kind === 'conversation'
      ? evidence
      : null;
  });
  protected readonly job = computed(() => {
    const evidence = this.evidence();
    return evidence?.kind === 'listing'
      ? evidence.job
      : null;
  });

  protected readonly subheading = computed(() => {
    const chat = this.chat();
    return chat
      ? `${chat.reporter} · ${chat.reported} · ${chat.jobTitle}`
      : (this.job()?.company ?? '');
  });
  protected readonly facts = computed(() => {
    const job = this.job();
    return job ? cardFacts(job) : [];
  });

  protected author(message: ChatMessage): string {
    const chat = this.chat();
    if (!chat) {
      return '';
    }
    switch (message.sender) {
      case 'me':
        return chat.reporter;
      case 'jobby':
        return 'Jobby';
      default:
        return chat.reported;
    }
  }
}
