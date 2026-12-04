import {
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { ChatAttachment } from '../../../core/models/conversation';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-attachment-chip',
  styleUrl: './attachment-chip.scss',
  templateUrl: './attachment-chip.html',
})
export class AttachmentChip {
  readonly attachment = input.required<ChatAttachment>();
  readonly removable = input(false);
  readonly onPrimary = input(false);
  readonly removed = output<void>();

  protected readonly language = inject(LanguageService);
  protected readonly isImage = computed(() =>
    this.attachment().type.startsWith('image/'),
  );
  protected readonly size = computed(() =>
    this.language.fileSize(this.attachment().size),
  );
}
