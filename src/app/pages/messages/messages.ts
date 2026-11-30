import {
  Component,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Conversation } from '../../models/conversation';
import { ReportDraft } from '../../models/job-report';
import { ReportJobDialog } from '../../components/report-job-dialog/report-job-dialog';
import { AdminService } from '../../services/admin.service';
import { SessionService } from '../../services/session.service';
import { DashboardShell } from '../../components/dashboard-shell/dashboard-shell';
import { ConversationItem } from '../../components/conversation-item/conversation-item';
import { MessageBubble } from '../../components/message-bubble/message-bubble';
import {
  ChatComposer,
  ComposerMessage,
} from '../../components/chat-composer/chat-composer';
import { ConversationService } from '../../services/conversation.service';
import { LanguageService } from '../../services/language.service';
import { ThemeService } from '../../services/theme.service';

function lastSentAt(conversation: Conversation): string {
  return (
    conversation.messages.at(-1)?.sentAt ??
    conversation.startedAt ??
    ''
  );
}

@Component({
  selector: 'app-messages',
  imports: [
    DashboardShell,
    ConversationItem,
    MessageBubble,
    ChatComposer,
    ReportJobDialog,
  ],
  styleUrl: './messages.scss',
  templateUrl: './messages.html',
})
export class Messages {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  private readonly chats = inject(ConversationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly admin = inject(AdminService);
  private readonly session = inject(SessionService);

  protected readonly isReportOpen = signal(false);

  protected readonly conversations =
    this.chats.conversations;
  protected readonly selectedId = signal<string | null>(
    null,
  );
  protected readonly search = signal('');

  protected readonly visibleConversations = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.conversations()
      .filter((conversation) =>
        conversation.company.toLowerCase().includes(query),
      )
      .sort((a, b) =>
        lastSentAt(b).localeCompare(lastSentAt(a)),
      );
  });

  protected readonly selectedConversation = computed(
    () =>
      this.conversations().find(
        (conversation) =>
          conversation.id === this.selectedId(),
      ) ?? null,
  );

  protected readonly composer = viewChild(ChatComposer);

  private readonly thread =
    viewChild<ElementRef<HTMLElement>>('thread');
  private readonly listItems =
    viewChild<ElementRef<HTMLElement>>('listItems');

  constructor() {
    const requested =
      this.route.snapshot.queryParamMap.get('chat');
    if (
      requested &&
      this.conversations().some(
        (conversation) => conversation.id === requested,
      )
    ) {
      this.selectedId.set(requested);
    }

    afterNextRender(() => {
      this.listItems()
        ?.nativeElement.querySelector('.active')
        ?.scrollIntoView({ block: 'nearest' });
    });

    afterRenderEffect(() => {
      this.selectedConversation();
      const element = this.thread()?.nativeElement;
      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    });
  }

  protected select(id: string): void {
    this.selectedId.set(id);
    this.composer()?.clear();
    this.syncUrl(id);
  }

  protected back(): void {
    this.selectedId.set(null);
    this.syncUrl(null);
  }

  protected send(message: ComposerMessage): void {
    const id = this.selectedId();
    if (!id) {
      return;
    }
    this.chats.send(id, message.text, message.attachments);
  }

  protected readonly reportTarget = computed(() => {
    const conversation = this.selectedConversation();
    return conversation
      ? { title: conversation.company, subtitle: conversation.jobTitle }
      : null;
  });

  protected onReportSubmitted(report: ReportDraft): void {
    const conversation = this.selectedConversation();
    if (!conversation) {
      return;
    }
    const reporter = this.session.isCompany()
      ? this.session.companyName
      : this.session.userName();
    // The admin sees the chat exactly as it was when it was reported.
    const messages = conversation.messages.map((message) => ({
      author:
        message.sender === 'me'
          ? reporter
          : message.sender === 'jobby'
            ? 'Jobby'
            : conversation.company,
      fromReported: message.sender === 'company',
      text: message.text,
      sentAt: message.sentAt,
      ...(message.attachments?.length
        ? {
            attachments: message.attachments.map(
              (attachment) => attachment.name,
            ),
          }
        : {}),
    }));

    this.admin.addReport({
      targetType: 'conversation',
      targetId: conversation.id,
      targetTitle: conversation.company,
      targetSubtitle: conversation.jobTitle,
      ownerId: this.admin.userIdByName(conversation.company),
      reason: report.reason,
      details: report.details,
      reporterName: reporter,
      evidence: {
        kind: 'conversation',
        reporter,
        reported: conversation.company,
        jobTitle: conversation.jobTitle,
        messages,
      },
    });
    this.chats.markReported(conversation.id);
  }

  private syncUrl(chat: string | null): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { chat },
      replaceUrl: true,
    });
  }
}
