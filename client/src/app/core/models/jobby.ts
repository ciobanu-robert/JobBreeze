import { ChatMessage } from './conversation';

export interface JobbyChat {
  id: string;
  title: string;
  startedAt: string;
  messages: ChatMessage[];
}

export type JobbyTopic =
  | 'cv'
  | 'interview'
  | 'salary'
  | 'jobs'
  | 'file'
  | 'other';

export interface JobbyReply {
  keywords: string[];
  topic: JobbyTopic;
}
