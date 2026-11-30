import {
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

export interface ChartSeries {
  key: string;
  label: string;
  values: number[];
}

export const CHART_HEIGHT = 220;
export const CHART_PADDING = {
  top: 12,
  right: 16,
  bottom: 28,
  left: 40,
};

/** Rounds the axis max up to a "nice" step so gridlines land on round numbers. */
export function niceTicks(max: number, count = 4): number[] {
  if (max <= 0) {
    return [0, 1];
  }
  const raw = max / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].find((m) => m * magnitude >= raw)! *
    magnitude;
  return Array.from(
    { length: Math.ceil(max / step) + 1 },
    (_, index) => index * step,
  );
}

export function formatCompact(value: number): string {
  return value >= 1000
    ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`
    : String(value);
}

/** Tracks the host element's width so charts render crisply at any size. */
export function observeWidth() {
  const host = inject(ElementRef<HTMLElement>);
  const width = signal(0);
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    const observer = new ResizeObserver(([entry]) =>
      width.set(Math.floor(entry.contentRect.width)),
    );
    observer.observe(host.nativeElement);
    destroyRef.onDestroy(() => observer.disconnect());
  });

  return width.asReadonly();
}
