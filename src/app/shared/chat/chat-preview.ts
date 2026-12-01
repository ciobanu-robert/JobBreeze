import { ChatMessage } from '../../core/models/conversation';
import { LanguageService } from '../../core/services/language.service';

export function chatPreview(
  last: ChatMessage | undefined,
  language: LanguageService,
): string {
  if (!last) {
    return '';
  }
  const file = last.attachments?.[0];
  const text =
    last.text ||
    (file
      ? `${language.t('messages.attachment')}: ${file.name}`
      : '');
  return last.sender === 'me'
    ? `${language.t('messages.you')}: ${text}`
    : text;
}
