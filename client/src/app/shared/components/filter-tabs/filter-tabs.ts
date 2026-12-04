import { Component, input, model } from '@angular/core';

export interface FilterOption<T extends string | number> {
  value: T;
  label: string;
  count?: number;
}

@Component({
  selector: 'app-filter-tabs',
  styleUrl: './filter-tabs.scss',
  template: `
    @for (option of options(); track option.value) {
      <button
        type="button"
        [class]="variant()"
        [class.active]="value() === option.value"
        [attr.aria-pressed]="value() === option.value"
        (click)="value.set(option.value)"
      >
        {{ option.label }}
        @if (option.count !== undefined) {
          <span class="count">{{ option.count }}</span>
        }
      </button>
    }
  `,
})
export class FilterTabs<T extends string | number> {
  readonly options = input.required<FilterOption<T>[]>();
  readonly value = model.required<T>();
  readonly variant = input<'tab' | 'chip'>('tab');
}
