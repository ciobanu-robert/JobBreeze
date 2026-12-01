import { Injectable, inject, signal } from '@angular/core';
import {
  ChatAttachment,
  ChatMessage,
} from '../models/conversation';
import { JobbyChat } from '../models/jobby';
import { LanguageService } from './language.service';
import { DEMO_JOBBY_CHATS } from '../../data/demo-jobby';
import {
  jobbyReplyKey,
  jobbyTopic,
} from '../../shared/utils/jobby-topics';

const REPLY_DELAY_MS = 1200;
const TITLE_MAX_LENGTH = 40;

@Injectable({ providedIn: 'root' })
export class JobbyService {
  private readonly language = inject(LanguageService);

  private readonly store = signal<JobbyChat[]>(
    DEMO_JOBBY_CHATS,
  );

  readonly chats = this.store.asReadonly();
  readonly typingIn = signal<string | null>(null);

  greeting(): ChatMessage {
    return this.message(
      'jobby',
      this.language.t('jobby.greeting'),
    );
  }

  startChat(greeting: ChatMessage): string {
    const chat: JobbyChat = {
      id: crypto.randomUUID(),
      title: '',
      startedAt: new Date().toISOString(),
      messages: [greeting],
    };

    this.store.update((list) => [chat, ...list]);
    return chat.id;
  }

  send(
    chatId: string,
    text: string,
    attachments: ChatAttachment[] = [],
  ): void {
    const message = this.message('me', text, attachments);
    this.store.update((list) =>
      list.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              title:
                chat.title ||
                text.slice(0, TITLE_MAX_LENGTH),
              messages: [...chat.messages, message],
            }
          : chat,
      ),
    );

    this.typingIn.set(chatId);
    setTimeout(() => {
      const reply = this.message(
        'jobby',
        this.replyTo(text, attachments),
      );

      this.store.update((list) =>
        list.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, reply],
              }
            : chat,
        ),
      );
      this.typingIn.set(null);
    }, REPLY_DELAY_MS);
  }

  private replyTo(
    text: string,
    attachments: ChatAttachment[],
  ): string {
    return this.language.t(
      jobbyReplyKey(jobbyTopic(text, attachments)),
    );
  }

  private message(
    sender: ChatMessage['sender'],
    text: string,
    attachments: ChatAttachment[] = [],
  ): ChatMessage {
    return {
      id: crypto.randomUUID(),
      sender,
      text,
      sentAt: new Date().toISOString(),
      ...(attachments.length ? { attachments } : {}),
    };
  }
}
