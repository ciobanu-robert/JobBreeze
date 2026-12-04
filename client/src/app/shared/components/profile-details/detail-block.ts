import { Component, input } from '@angular/core';

@Component({
  selector: 'app-detail-block',
  template: `
    <h3>
      <span
        class="icon"
        [style.--icon]="'url(' + icon() + ')'"
      ></span>
      {{ heading() }}
    </h3>
    @if (text()) {
      <p class="detail-text">{{ text() }}</p>
    }
    @if (pills().length) {
      <div class="pill-list">
        @for (pill of pills(); track $index) {
          <span class="pill">{{ pill }}</span>
        }
      </div>
    }
    <ng-content></ng-content>
  `,
  styles: `
    h3 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      color: var(--muted-foreground);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h3 .icon {
      width: 14px;
      height: 14px;
      color: var(--primary);
    }

    .detail-text {
      color: var(--foreground);
      font-size: 14px;
      line-height: 1.55;
      white-space: pre-line;
    }
  `,
})
export class DetailBlock {
  readonly icon = input.required<string>();
  readonly heading = input.required<string>();
  readonly text = input('');
  readonly pills = input<string[]>([]);
}
