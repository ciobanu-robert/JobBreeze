import { Component, input } from '@angular/core';

@Component({
  selector: 'app-conversation-item',
  styleUrl: './conversation-item.scss',
  templateUrl: './conversation-item.html',
})
export class ConversationItem {
  readonly heading = input.required<string>();
  readonly preview = input('');
  readonly date = input('');
  readonly initials = input('');
  readonly active = input(false);
}
