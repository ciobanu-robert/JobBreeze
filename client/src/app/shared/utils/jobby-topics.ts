import { ChatAttachment } from '../../core/models/conversation';
import { JobbyTopic } from '../../core/models/jobby';
import { JOBBY_REPLIES } from '../../data/demo-jobby';
import { LANGUAGES } from '../../i18n/languages';

export const JOBBY_TOPICS: JobbyTopic[] = [
  'cv',
  'interview',
  'salary',
  'jobs',
  'file',
  'other',
];

const FALLBACK_REPLIES = new Set<string>(
  LANGUAGES.map(
    (language) =>
      language.translations['jobby.reply.fallback'],
  ),
);

export function jobbyTopic(
  text: string,
  attachments: readonly ChatAttachment[] = [],
): JobbyTopic {
  if (!text.trim() && attachments.length) {
    return 'file';
  }
  const lower = text.toLowerCase();
  const reply = JOBBY_REPLIES.find(({ keywords }) =>
    keywords.some((word) => lower.includes(word)),
  );
  return reply?.topic ?? 'other';
}

export function jobbyReplyKey(topic: JobbyTopic): string {
  return `jobby.reply.${topic === 'other' ? 'fallback' : topic}`;
}

export function isFallbackReply(text: string): boolean {
  return FALLBACK_REPLIES.has(text);
}
