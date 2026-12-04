import {
  Component,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { SearchInput } from '../../components/search-input/search-input';

@Component({
  selector: 'app-chat-layout',
  imports: [SearchInput],
  styleUrl: './chat-layout.scss',
  templateUrl: './chat-layout.html',
})
export class ChatLayout {
  readonly heading = input('');
  readonly subheading = input('');
  readonly searchPlaceholder = input('');
  readonly search = model('');
  readonly hasChat = input(false);
  readonly showChat = input(false);
  readonly chatTitle = input('');
  readonly chatSubtitle = input('');
  readonly emptyText = input('');
  readonly backLabel = input('');
  readonly scrollKey = input<unknown>(null);
  readonly back = output<void>();

  private readonly list =
    viewChild<ElementRef<HTMLElement>>('list');
  private readonly thread =
    viewChild<ElementRef<HTMLElement>>('thread');

  constructor() {
    afterNextRender(() => {
      this.list()
        ?.nativeElement.querySelector('.active')
        ?.scrollIntoView({ block: 'nearest' });
    });
    afterRenderEffect(() => {
      this.scrollKey();
      const element = this.thread()?.nativeElement;
      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    });
  }
}
