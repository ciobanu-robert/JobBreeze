import {
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { ChatMessage } from '../../../core/models/conversation';
import { LanguageService } from '../../../core/services/language.service';
import { AttachmentChip } from '../../components/attachment-chip/attachment-chip';

@Component({
  selector: 'app-message-bubble',
  imports: [AttachmentChip],
  styleUrl: './message-bubble.scss',
  templateUrl: './message-bubble.html',
})
export class MessageBubble {
  readonly message = input.required<ChatMessage>();
  readonly author = input('');
  readonly highlight = input(false);

  protected readonly language = inject(LanguageService);
  protected readonly isMine = computed(
    () => this.message().sender === 'me',
  );
  protected readonly time = computed(() =>
    this.language.dateTime(this.message().sentAt),
  );
}
