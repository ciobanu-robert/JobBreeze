import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-search-input',
  styleUrl: './search-input.scss',
  template: `
    <label class="search">
      <span
        class="icon"
        style="--icon: url(/assets/ui/search.svg)"
      ></span>
      <input
        type="search"
        [placeholder]="placeholder()"
        [value]="value()"
        (input)="value.set($any($event.target).value)"
      />
    </label>
  `,
})
export class SearchInput {
  readonly value = model('');
  readonly placeholder = input('');
}
