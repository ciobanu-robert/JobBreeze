import {
  Component,
  computed,
  input,
  signal,
} from '@angular/core';
import {
  CHART_HEIGHT,
  CHART_PADDING,
  ChartSeries,
  formatCompact,
  niceTicks,
  observeWidth,
} from './chart-utils';

const X_LABEL_COUNT = 5;

@Component({
  selector: 'app-line-chart',
  styleUrl: './charts.scss',
  template: `
    <div class="legend">
      @for (
        line of series();
        track line.key;
        let i = $index
      ) {
        <span class="legend-item">
          <span
            class="swatch"
            [class]="'series-' + (i + 1)"
          ></span>
          {{ line.label }}
        </span>
      }
    </div>

    <div class="plot" (pointerleave)="hover.set(null)">
      @if (width() > 0) {
        <svg
          [attr.width]="width()"
          [attr.height]="height"
          role="img"
          [attr.aria-label]="ariaLabel()"
          (pointermove)="onPointer($event)"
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
          @for (index of xLabelIndexes(); track index) {
            <text
              class="axis-label"
              [attr.text-anchor]="
                index === 0
                  ? 'start'
                  : index === labels().length - 1
                    ? 'end'
                    : 'middle'
              "
              [attr.x]="x(index)"
              [attr.y]="height - 8"
            >
              {{ labels()[index] }}
            </text>
          }

          @for (
            path of paths();
            track path.key;
            let i = $index
          ) {
            <path
              class="line"
              [class]="'line stroke-' + (i + 1)"
              [attr.d]="path.d"
            />
          }

          @if (hover() !== null) {
            @let index = hover()!;
            <line
              class="crosshair"
              [attr.x1]="x(index)"
              [attr.x2]="x(index)"
              [attr.y1]="pad.top"
              [attr.y2]="height - pad.bottom"
            />
            @for (
              line of series();
              track line.key;
              let i = $index
            ) {
              <circle
                [class]="'dot fill-' + (i + 1)"
                r="4"
                [attr.cx]="x(index)"
                [attr.cy]="y(line.values[index])"
              />
            }
          }
        </svg>

        @if (hover() !== null) {
          @let index = hover()!;
          <div
            class="tooltip"
            [class.flip]="x(index) > width() / 2"
            [style.left.px]="x(index)"
          >
            <p class="tooltip-title">
              {{ labels()[index] }}
            </p>
            @for (
              line of series();
              track line.key;
              let i = $index
            ) {
              <p class="tooltip-row">
                <span
                  class="swatch"
                  [class]="'series-' + (i + 1)"
                ></span>
                {{ line.label }}
                <strong>{{ line.values[index] }}</strong>
              </p>
            }
          </div>
        }
      }
    </div>
  `,
})
export class LineChart {
  readonly series = input.required<ChartSeries[]>();
  readonly labels = input.required<string[]>();
  readonly ariaLabel = input('');

  protected readonly width = observeWidth();
  protected readonly height = CHART_HEIGHT;
  protected readonly pad = CHART_PADDING;
  protected readonly hover = signal<number | null>(null);
  protected readonly compact = formatCompact;

  protected readonly ticks = computed(() =>
    niceTicks(
      Math.max(
        0,
        ...this.series().flatMap((line) => line.values),
      ),
    ),
  );

  protected readonly xLabelIndexes = computed(() => {
    const last = this.labels().length - 1;
    if (last <= 0) {
      return [0];
    }
    const count = Math.min(X_LABEL_COUNT, last + 1);
    return Array.from({ length: count }, (_, index) =>
      Math.round((index * last) / (count - 1)),
    );
  });

  protected readonly paths = computed(() =>
    this.series().map((line) => ({
      key: line.key,
      d: line.values
        .map(
          (value, index) =>
            `${index ? 'L' : 'M'}${this.x(index)},${this.y(value)}`,
        )
        .join(''),
    })),
  );

  protected x(index: number): number {
    const span = Math.max(1, this.labels().length - 1);
    const plot =
      this.width() - this.pad.left - this.pad.right;
    return this.pad.left + (index / span) * plot;
  }

  protected y(value: number): number {
    const ticks = this.ticks();
    const max = ticks[ticks.length - 1];
    const plot =
      this.height - this.pad.top - this.pad.bottom;
    return this.pad.top + plot - (value / max) * plot;
  }

  protected onPointer(event: PointerEvent): void {
    const svg = event.currentTarget as SVGSVGElement;
    const offset =
      event.clientX - svg.getBoundingClientRect().left;
    const span = Math.max(1, this.labels().length - 1);
    const plot =
      this.width() - this.pad.left - this.pad.right;
    const index = Math.round(
      ((offset - this.pad.left) / plot) * span,
    );
    this.hover.set(Math.min(span, Math.max(0, index)));
  }
}
