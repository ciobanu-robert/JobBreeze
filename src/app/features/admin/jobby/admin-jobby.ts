import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  AdminJobbyChat,
  AdminUserRole,
} from '../../../core/models/admin';
import { ChatMessage } from '../../../core/models/conversation';
import { JobbyTopic } from '../../../core/models/jobby';
import { AdminService } from '../../../core/services/admin.service';
import { LanguageService } from '../../../core/services/language.service';
import { MessageBubble } from '../../../shared/chat/message-bubble/message-bubble';
import { Dialog } from '../../../shared/components/dialog/dialog';
import {
  FilterOption,
  FilterTabs,
} from '../../../shared/components/filter-tabs/filter-tabs';
import { PageLayout } from '../../../shared/components/page-layout/page-layout';
import { SearchInput } from '../../../shared/components/search-input/search-input';
import { matchesQuery } from '../../../shared/utils/collections';
import {
  JOBBY_TOPICS,
  isFallbackReply,
  jobbyTopic,
} from '../../../shared/utils/jobby-topics';

type RoleFilter = AdminUserRole | 'all';
type TopicFilter = JobbyTopic | 'unanswered' | 'all';

const ROLE_FILTERS: RoleFilter[] = ['all', 'seeker', 'company'];
const UNANSWERED_LIMIT = 5;

interface Question {
  message: ChatMessage;
  topic: JobbyTopic;
  unanswered: boolean;
}

interface ChatRow {
  chat: AdminJobbyChat;
  questions: Question[];
  topics: JobbyTopic[];
  unanswered: number;
}

interface Kpi {
  labelKey: string;
  value: string;
  hintKey: string;
}

function analyse(chat: AdminJobbyChat): ChatRow {
  const questions: Question[] = [];
  chat.messages.forEach((message, index) => {
    if (message.sender !== 'me') {
      return;
    }
    const reply = chat.messages
      .slice(index + 1)
      .find((next) => next.sender === 'jobby');
    questions.push({
      message,
      topic: jobbyTopic(message.text, message.attachments),
      unanswered: !!reply && isFallbackReply(reply.text),
    });
  });
  return {
    chat,
    questions,
    topics: JOBBY_TOPICS.filter((topic) =>
      questions.some((question) => question.topic === topic),
    ),
    unanswered: questions.filter(
      (question) => question.unanswered,
    ).length,
  };
}

@Component({
  selector: 'app-admin-jobby',
  imports: [
    PageLayout,
    FilterTabs,
    SearchInput,
    Dialog,
    MessageBubble,
  ],
  styleUrls: ['../admin.scss', './admin-jobby.scss'],
  templateUrl: './admin-jobby.html',
})
export class AdminJobby {
  protected readonly language = inject(LanguageService);
  private readonly admin = inject(AdminService);

  protected readonly role = signal<RoleFilter>('all');
  protected readonly topic = signal<TopicFilter>('all');
  protected readonly query = signal('');
  protected readonly viewing = signal<ChatRow | null>(null);

  private readonly rows = computed(() =>
    this.admin.jobbyChats().map(analyse),
  );
  private readonly questions = computed(() =>
    this.rows().flatMap((row) =>
      row.questions.map((question) => ({ ...question, row })),
    ),
  );

  protected readonly kpis = computed<Kpi[]>(() => {
    const rows = this.rows();
    const questions = this.questions();
    const unanswered = questions.filter(
      (question) => question.unanswered,
    ).length;
    const share = questions.length
      ? Math.round((unanswered / questions.length) * 100)
      : 0;
    return [
      {
        labelKey: 'admin.jobbyKpiChats',
        value: this.language.formatNumber(rows.length),
        hintKey: 'admin.jobbyKpiChatsHint',
      },
      {
        labelKey: 'admin.jobbyKpiQuestions',
        value: this.language.formatNumber(questions.length),
        hintKey: 'admin.jobbyKpiQuestionsHint',
      },
      {
        labelKey: 'admin.jobbyKpiUsers',
        value: this.language.formatNumber(
          new Set(rows.map((row) => row.chat.userId)).size,
        ),
        hintKey: 'admin.jobbyKpiUsersHint',
      },
      {
        labelKey: 'admin.jobbyKpiUnanswered',
        value: `${share}%`,
        hintKey: 'admin.jobbyKpiUnansweredHint',
      },
    ];
  });

  protected readonly topicStats = computed(() => {
    const questions = this.questions();
    const total = questions.length || 1;
    return JOBBY_TOPICS.map((topic) => {
      const count = questions.filter(
        (question) => question.topic === topic,
      ).length;
      return {
        topic,
        count,
        share: Math.round((count / total) * 100),
      };
    })
      .filter((stat) => stat.count > 0)
      .sort((a, b) => b.count - a.count);
  });

  protected readonly unansweredQuestions = computed(() =>
    this.questions()
      .filter((question) => question.unanswered)
      .sort((a, b) =>
        b.message.sentAt.localeCompare(a.message.sentAt),
      )
      .slice(0, UNANSWERED_LIMIT),
  );

  protected readonly roleOptions = computed<
    FilterOption<RoleFilter>[]
  >(() =>
    ROLE_FILTERS.map((role) => ({
      value: role,
      label: this.language.t(`admin.roleFilter.${role}`),
      count: this.rows().filter(
        (row) => role === 'all' || row.chat.role === role,
      ).length,
    })),
  );

  protected readonly topicOptions = computed<
    FilterOption<TopicFilter>[]
  >(() => {
    const rows = this.rows();
    const filters: TopicFilter[] = [
      'all',
      'unanswered',
      ...JOBBY_TOPICS,
    ];
    return filters.map((topic) => ({
      value: topic,
      label: this.language.t(`admin.jobbyTopic.${topic}`),
      count:
        topic === 'all'
          ? undefined
          : rows.filter((row) => this.hasTopic(row, topic))
              .length,
    }));
  });

  protected readonly filtered = computed(() =>
    this.rows().filter(
      (row) =>
        (this.role() === 'all' ||
          row.chat.role === this.role()) &&
        this.hasTopic(row, this.topic()) &&
        matchesQuery(
          this.query(),
          row.chat.title,
          row.chat.userName,
          ...row.questions.map(
            (question) => question.message.text,
          ),
        ),
    ),
  );

  protected readonly unansweredIds = computed(
    () =>
      new Set(
        this.viewing()
          ?.questions.filter((question) => question.unanswered)
          .map((question) => question.message.id) ?? [],
      ),
  );

  protected toggleTopic(topic: JobbyTopic): void {
    this.topic.update((current) =>
      current === topic ? 'all' : topic,
    );
  }

  protected author(message: ChatMessage): string {
    return message.sender === 'jobby'
      ? 'Jobby'
      : (this.viewing()?.chat.userName ?? '');
  }

  protected subheading(row: ChatRow | null): string {
    if (!row) {
      return '';
    }
    return [
      row.chat.userName,
      this.language.t(`admin.role.${row.chat.role}`),
      this.language.dateTime(row.chat.startedAt),
    ].join(' · ');
  }

  private hasTopic(row: ChatRow, topic: TopicFilter): boolean {
    if (topic === 'all') {
      return true;
    }
    if (topic === 'unanswered') {
      return row.unanswered > 0;
    }
    return row.topics.includes(topic);
  }
}
