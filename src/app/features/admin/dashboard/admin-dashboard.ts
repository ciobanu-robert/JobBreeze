import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FilterOption,
  FilterTabs,
} from '../../../shared/components/filter-tabs/filter-tabs';
import { PageLayout } from '../../../shared/components/page-layout/page-layout';
import { BarChart } from '../charts/bar-chart';
import { ChartSeries } from '../charts/chart-utils';
import { LineChart } from '../charts/line-chart';
import { DailyMetric } from '../../../core/models/admin';
import { AdminService } from '../../../core/services/admin.service';
import { LanguageService } from '../../../core/services/language.service';

type RangeDays = 7 | 30 | 90;

const RANGES: RangeDays[] = [7, 30, 90];
const ATTENTION_LIMIT = 3;
const WEEK = 7;

interface Kpi {
  labelKey: string;
  value: number;
  delta: number | null;
  link?: string;
}

function sum(
  metrics: DailyMetric[],
  pick: (metric: DailyMetric) => number,
): number {
  return metrics.reduce(
    (total, metric) => total + pick(metric),
    0,
  );
}

function percentChange(
  current: number,
  previous: number,
): number | null {
  return previous
    ? Math.round(((current - previous) / previous) * 100)
    : null;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [
    PageLayout,
    FilterTabs,
    RouterLink,
    LineChart,
    BarChart,
  ],
  styleUrls: ['../admin.scss', './admin-dashboard.scss'],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  protected readonly language = inject(LanguageService);
  protected readonly admin = inject(AdminService);

  protected readonly range = signal<RangeDays>(30);
  protected readonly rangeOptions = computed<
    FilterOption<RangeDays>[]
  >(() =>
    RANGES.map((days) => ({
      value: days,
      label: `${days} ${this.language.t('admin.days')}`,
    })),
  );

  private readonly current = computed(() =>
    this.admin.metrics.slice(-this.range()),
  );
  private readonly previous = computed(() =>
    this.admin.metrics.slice(
      -2 * this.range(),
      -this.range(),
    ),
  );

  protected readonly kpis = computed<Kpi[]>(() => {
    const signups = (metric: DailyMetric) =>
      metric.seekers + metric.companies;
    const newUsers = sum(this.current(), signups);
    const applications = sum(
      this.current(),
      (metric) => metric.applications,
    );
    return [
      {
        labelKey: 'admin.kpiNewUsers',
        value: newUsers,
        delta: percentChange(
          newUsers,
          sum(this.previous(), signups),
        ),
      },
      {
        labelKey: 'admin.kpiApplications',
        value: applications,
        delta: percentChange(
          applications,
          sum(
            this.previous(),
            (metric) => metric.applications,
          ),
        ),
      },
      {
        labelKey: 'admin.kpiPendingJobs',
        value: this.admin.pendingJobs().length,
        delta: null,
        link: '/admin/moderation',
      },
      {
        labelKey: 'admin.kpiOpenReports',
        value: this.admin.openReports().length,
        delta: null,
        link: '/admin/reports',
      },
    ];
  });

  protected readonly signupLabels = computed(() =>
    this.current().map((metric) =>
      this.dayLabel(metric.date),
    ),
  );

  protected readonly signupSeries = computed<ChartSeries[]>(
    () => [
      {
        key: 'seekers',
        label: this.language.t('admin.seriesSeekers'),
        values: this.current().map(
          (metric) => metric.seekers,
        ),
      },
      {
        key: 'companies',
        label: this.language.t('admin.seriesCompanies'),
        values: this.current().map(
          (metric) => metric.companies,
        ),
      },
    ],
  );

  protected readonly applicationBars = computed(() => {
    const metrics = this.current();
    if (this.range() < 90) {
      return {
        labels: metrics.map((metric) =>
          this.dayLabel(metric.date),
        ),
        values: metrics.map(
          (metric) => metric.applications,
        ),
      };
    }
    const labels: string[] = [];
    const values: number[] = [];
    for (let end = metrics.length; end > 0; end -= WEEK) {
      const week = metrics.slice(
        Math.max(0, end - WEEK),
        end,
      );
      labels.unshift(this.dayLabel(week[0].date));
      values.unshift(
        sum(week, (metric) => metric.applications),
      );
    }
    return { labels, values };
  });

  protected readonly pendingPreview = computed(() =>
    this.admin.pendingJobs().slice(0, ATTENTION_LIMIT),
  );
  protected readonly reportPreview = computed(() =>
    this.admin.openReports().slice(0, ATTENTION_LIMIT),
  );

  private dayLabel(date: string): string {
    return this.language.formatDate(date, {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
  }
}
