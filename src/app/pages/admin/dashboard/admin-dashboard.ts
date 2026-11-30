import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BarChart } from '../../../components/charts/bar-chart';
import { ChartSeries } from '../../../components/charts/chart-utils';
import { LineChart } from '../../../components/charts/line-chart';
import { DashboardShell } from '../../../components/dashboard-shell/dashboard-shell';
import { DailyMetric } from '../../../models/admin';
import { AdminService } from '../../../services/admin.service';
import { LanguageService } from '../../../services/language.service';
import { formatDate } from '../../../utils/date-format';

type RangeDays = 7 | 30 | 90;

const RANGES: RangeDays[] = [7, 30, 90];
const ATTENTION_LIMIT = 3;
const WEEK = 7;

interface Kpi {
  labelKey: string;
  value: number;
  /** Percent change against the previous period of the same length. */
  delta: number | null;
  link?: string;
}

function sum(
  metrics: DailyMetric[],
  pick: (metric: DailyMetric) => number,
): number {
  return metrics.reduce((total, metric) => total + pick(metric), 0);
}

function percentChange(current: number, previous: number): number | null {
  return previous ? Math.round(((current - previous) / previous) * 100) : null;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [DashboardShell, RouterLink, LineChart, BarChart],
  styleUrls: ['../admin-page.scss', './admin-dashboard.scss'],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  protected readonly language = inject(LanguageService);
  protected readonly admin = inject(AdminService);

  protected readonly ranges = RANGES;
  protected readonly range = signal<RangeDays>(30);

  private readonly current = computed(() =>
    this.admin.metrics.slice(-this.range()),
  );
  private readonly previous = computed(() =>
    this.admin.metrics.slice(-2 * this.range(), -this.range()),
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
        delta: percentChange(newUsers, sum(this.previous(), signups)),
      },
      {
        labelKey: 'admin.kpiApplications',
        value: applications,
        delta: percentChange(
          applications,
          sum(this.previous(), (metric) => metric.applications),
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
    this.current().map((metric) => this.dayLabel(metric.date)),
  );

  protected readonly signupSeries = computed<ChartSeries[]>(() => [
    {
      key: 'seekers',
      label: this.language.t('admin.seriesSeekers'),
      values: this.current().map((metric) => metric.seekers),
    },
    {
      key: 'companies',
      label: this.language.t('admin.seriesCompanies'),
      values: this.current().map((metric) => metric.companies),
    },
  ]);

  /** Daily bars for short ranges, weekly totals for 90 days. */
  protected readonly applicationBars = computed(() => {
    const metrics = this.current();
    if (this.range() < 90) {
      return {
        labels: metrics.map((metric) => this.dayLabel(metric.date)),
        values: metrics.map((metric) => metric.applications),
      };
    }
    const labels: string[] = [];
    const values: number[] = [];
    for (let end = metrics.length; end > 0; end -= WEEK) {
      const week = metrics.slice(Math.max(0, end - WEEK), end);
      labels.unshift(this.dayLabel(week[0].date));
      values.unshift(sum(week, (metric) => metric.applications));
    }
    return { labels, values };
  });

  protected readonly pendingPreview = computed(() =>
    this.admin.pendingJobs().slice(0, ATTENTION_LIMIT),
  );
  protected readonly reportPreview = computed(() =>
    this.admin.openReports().slice(0, ATTENTION_LIMIT),
  );

  protected formatNumber(value: number): string {
    return value.toLocaleString(
      this.language.currentLanguage() === 'ro' ? 'ro-RO' : 'en-GB',
    );
  }

  private dayLabel(date: string): string {
    return formatDate(date, this.language.currentLanguage(), {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
  }
}
