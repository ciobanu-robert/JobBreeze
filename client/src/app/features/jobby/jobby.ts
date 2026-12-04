import {
  Component,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { JobbyChat } from '../../core/models/jobby';
import { JobbyService } from '../../core/services/jobby.service';
import { LanguageService } from '../../core/services/language.service';
import {
  ChatComposer,
  ComposerMessage,
} from '../../shared/chat/chat-composer/chat-composer';
import { ChatLayout } from '../../shared/chat/chat-layout/chat-layout';
import { chatPreview } from '../../shared/chat/chat-preview';
import { ConversationItem } from '../../shared/chat/conversation-item/conversation-item';
import { MessageBubble } from '../../shared/chat/message-bubble/message-bubble';
import { matchesQuery } from '../../shared/utils/collections';

const SUGGESTIONS = [
  'jobby.suggestionCv',
  'jobby.suggestionInterview',
  'jobby.suggestionJobs',
];

function lastActivity(chat: JobbyChat): string {
  return chat.messages.at(-1)?.sentAt ?? chat.startedAt;
}

@Component({
  selector: 'app-jobby',
  imports: [
    ChatLayout,
    ConversationItem,
    MessageBubble,
    ChatComposer,
  ],
  styleUrl: './jobby.scss',
  templateUrl: './jobby.html',
})
export class Jobby {
  protected readonly language = inject(LanguageService);
  private readonly jobby = inject(JobbyService);

  protected readonly suggestions = SUGGESTIONS;
  protected readonly search = signal('');
  protected readonly selectedId = signal<string | null>(
    null,
  );
  protected readonly showChat = signal(true);
  private readonly draftGreeting = signal(
    this.jobby.greeting(),
  );
  private readonly composer = viewChild(ChatComposer);

  protected readonly chats = computed(() =>
    this.jobby
      .chats()
      .filter((chat) =>
        matchesQuery(this.search(), this.title(chat)),
      )
      .sort((a, b) =>
        lastActivity(b).localeCompare(lastActivity(a)),
      ),
  );

  protected readonly selected = computed(
    () =>
      this.jobby
        .chats()
        .find((chat) => chat.id === this.selectedId()) ??
      null,
  );

  protected readonly messages = computed(
    () =>
      this.selected()?.messages ?? [this.draftGreeting()],
  );

  protected readonly isTyping = computed(() => {
    const id = this.selectedId();
    return id !== null && this.jobby.typingIn() === id;
  });

  protected newChat(): void {
    this.selectedId.set(null);
    this.draftGreeting.set(this.jobby.greeting());
    this.open();
  }

  protected select(id: string): void {
    this.selectedId.set(id);
    this.open();
  }

  protected send(message: ComposerMessage): void {
    let id = this.selectedId();
    if (id === null) {
      id = this.jobby.startChat(this.draftGreeting());
      this.selectedId.set(id);
    }
    this.jobby.send(id, message.text, message.attachments);
  }

  protected ask(key: string): void {
    this.send({
      text: this.language.t(key),
      attachments: [],
    });
  }

  protected title(chat: JobbyChat): string {
    return chat.title || this.language.t('jobby.newChat');
  }

  protected preview(chat: JobbyChat): string {
    return chatPreview(chat.messages.at(-1), this.language);
  }

  protected date(chat: JobbyChat): string {
    return this.language.dayMonth(lastActivity(chat));
  }

  private open(): void {
    this.showChat.set(true);
    this.composer()?.clear();
  }
}
