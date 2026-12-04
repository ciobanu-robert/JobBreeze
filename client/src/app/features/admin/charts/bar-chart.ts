import {
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import {
  CHART_HEIGHT,
  CHART_PADDING,
  formatCompact,
  niceTicks,
  observeWidth,
} from './chart-utils';

const MAX_BAR_WIDTH = 24;
const RADIUS = 4;

@Component({
  selector: 'app-bar-chart',
  styleUrl: './charts.scss',
  template: `
    <div class="plot" (pointerleave)="hover.set(null)">
      @if (width() > 0) {
        <svg
          [attr.width]="width()"
          [attr.height]="height"
          role="img"
          [attr.aria-label]="ariaLabel()"
        >
          @for (tick of ticks(); track tick) {
            <line
              class="grid"
              [attr.x1]="pad.left"
              [attr.x2]="width() - pad.right"
              [attr.y1]="y(tick)"
              [attr.y2]="y(tick)"
            />
            <text
              class="axis-label"
              text-anchor="end"
              [attr.x]="pad.left - 8"
              [attr.y]="y(tick) + 4"
            >
              {{ compact(tick) }}
            </text>
          }

          @for (
            bar of bars();
            track $index;
            let i = $index
          ) {
            <path
              class="bar fill-1"
              [class.dimmed]="
                hover() !== null && hover() !== i
              "
              [attr.d]="bar.d"
            />
            @if (showLabel(i)) {
              <text
                class="axis-label"
                text-anchor="middle"
                [attr.x]="bar.center"
                [attr.y]="height - 8"
              >
                {{ labels()[i] }}
              </text>
            }
            <rect
              class="hit"
              [attr.x]="bar.center - band() / 2"
              [attr.width]="band()"
              [attr.y]="pad.top"
              [attr.height]="height - pad.top - pad.bottom"
              (pointerenter)="hover.set(i)"
            />
          }
        </svg>

        @if (hover() !== null) {
          @let index = hover()!;
          <div
            class="tooltip"
            [class.flip]="
              bars()[index].center > width() / 2
            "
            [style.left.px]="bars()[index].center"
          >
            <p class="tooltip-title">
              {{ labels()[index] }}
            </p>
            <p class="tooltip-row">
              <span class="swatch series-1"></span>
              {{ seriesLabel() }}
              <strong>{{ values()[index] }}</strong>
            </p>
          </div>
        }
      }
    </div>
  `,
})
export class BarChart {
  readonly values = input.required<number[]>();
  readonly labels = input.required<string[]>();
  readonly seriesLabel = input('');
  readonly ariaLabel = input('');

  protected readonly width = observeWidth();
  protected readonly height = CHART_HEIGHT;
  protected readonly pad = CHART_PADDING;
  protected readonly hover = signal<number | null>(null);
  protected readonly compact = formatCompact;

  protected readonly ticks = computed(() =>
    niceTicks(Math.max(0, ...this.values())),
  );

  protected readonly band = computed(
    () =>
      (this.width() - this.pad.left - this.pad.right) /
      Math.max(1, this.values().length),
  );

  protected readonly bars = computed(() => {
    const barWidth = Math.min(
      MAX_BAR_WIDTH,
      this.band() * 0.6,
    );
    const base = this.y(0);
    return this.values().map((value, index) => {
      const center =
        this.pad.left + this.band() * (index + 0.5);
      const left = center - barWidth / 2;
      const top = this.y(value);
      const r = Math.min(
        RADIUS,
        (base - top) / 2,
        barWidth / 2,
      );
      return {
        center,
        d:
          `M${left},${base}V${top + r}` +
          `Q${left},${top} ${left + r},${top}` +
          `H${left + barWidth - r}` +
          `Q${left + barWidth},${top} ${left + barWidth},${top + r}` +
          `V${base}Z`,
      };
    });
  });

  protected showLabel(index: number): boolean {
    const every = Math.ceil(56 / Math.max(1, this.band()));
    const last = this.values().length - 1;
    return (last - index) % every === 0;
  }

  protected y(value: number): number {
    const ticks = this.ticks();
    const max = ticks[ticks.length - 1];
    const plot =
      this.height - this.pad.top - this.pad.bottom;
    return this.pad.top + plot - (value / max) * plot;
  }
}
