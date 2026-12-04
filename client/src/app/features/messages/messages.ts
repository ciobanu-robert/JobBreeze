import {
  Component,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Conversation } from '../../core/models/conversation';
import { ReportDraft } from '../../core/models/report';
import { AdminService } from '../../core/services/admin.service';
import { ConversationService } from '../../core/services/conversation.service';
import { LanguageService } from '../../core/services/language.service';
import { SessionService } from '../../core/services/session.service';
import {
  ChatComposer,
  ComposerMessage,
} from '../../shared/chat/chat-composer/chat-composer';
import { ChatLayout } from '../../shared/chat/chat-layout/chat-layout';
import { chatPreview } from '../../shared/chat/chat-preview';
import { ConversationItem } from '../../shared/chat/conversation-item/conversation-item';
import { MessageBubble } from '../../shared/chat/message-bubble/message-bubble';
import { ReportDialog } from '../../shared/components/report-dialog/report-dialog';
import { matchesQuery } from '../../shared/utils/collections';

function lastActivity(conversation: Conversation): string {
  return (
    conversation.messages.at(-1)?.sentAt ??
    conversation.startedAt ??
    ''
  );
}

@Component({
  selector: 'app-messages',
  imports: [
    ChatLayout,
    ConversationItem,
    MessageBubble,
    ChatComposer,
    ReportDialog,
  ],
  styleUrl: './messages.scss',
  templateUrl: './messages.html',
})
export class Messages {
  protected readonly language = inject(LanguageService);
  private readonly chats = inject(ConversationService);
  private readonly admin = inject(AdminService);
  private readonly session = inject(SessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly search = signal('');
  protected readonly isReportOpen = signal(false);
  protected readonly selectedId = signal<string | null>(
    this.validChat(
      this.route.snapshot.queryParamMap.get('chat'),
    ),
  );
  private readonly composer = viewChild(ChatComposer);

  protected readonly conversations = computed(() =>
    this.chats
      .conversations()
      .filter((conversation) =>
        matchesQuery(this.search(), conversation.company),
      )
      .sort((a, b) =>
        lastActivity(b).localeCompare(lastActivity(a)),
      ),
  );

  protected readonly selected = computed(
    () =>
      this.chats
        .conversations()
        .find(
          (conversation) =>
            conversation.id === this.selectedId(),
        ) ?? null,
  );

  protected readonly reportTarget = computed(() => {
    const conversation = this.selected();
    return conversation
      ? {
          title: conversation.company,
          subtitle: conversation.jobTitle,
        }
      : null;
  });

  protected preview(conversation: Conversation): string {
    return chatPreview(
      conversation.messages.at(-1),
      this.language,
    );
  }

  protected date(conversation: Conversation): string {
    const last = conversation.messages.at(-1);
    return last ? this.language.dayMonth(last.sentAt) : '';
  }

  protected select(id: string | null): void {
    this.selectedId.set(id);
    this.composer()?.clear();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { chat: id },
      replaceUrl: true,
    });
  }

  protected send(message: ComposerMessage): void {
    const id = this.selectedId();
    if (id) {
      this.chats.send(
        id,
        message.text,
        message.attachments,
      );
    }
  }

  protected onReportSubmitted(report: ReportDraft): void {
    const conversation = this.selected();
    if (!conversation) {
      return;
    }
    const reporter = this.session.displayName();
    this.admin.addReport({
      targetType: 'conversation',
      targetId: conversation.id,
      targetTitle: conversation.company,
      targetSubtitle: conversation.jobTitle,
      ownerId: this.admin.userIdByName(
        conversation.company,
      ),
      reason: report.reason,
      details: report.details,
      reporterName: reporter,
      evidence: {
        kind: 'conversation',
        reporter,
        reported: conversation.company,
        jobTitle: conversation.jobTitle,
        messages: conversation.messages,
      },
    });
    this.chats.markReported(conversation.id);
  }

  private validChat(id: string | null): string | null {
    return this.chats
      .conversations()
      .some((c) => c.id === id)
      ? id
      : null;
  }
}
