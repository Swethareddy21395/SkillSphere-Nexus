import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ContentService } from '../../../core/services/content.service';
import { ContentItem, ContentType } from '../../../core/interfaces/content.interface';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss',
})
export class ContentComponent {
  private readonly contentService = inject(ContentService);

  readonly items = this.contentService.items;
  readonly types = this.contentService.types;
  readonly typeFilter = signal<'All' | ContentType>('All');

  readonly filteredItems = computed(() => {
    const type = this.typeFilter();
    return this.items().filter((i) => type === 'All' || i.type === type);
  });

  typeIcon(type: ContentType): string {
    switch (type) {
      case 'Video':
        return 'play_circle';
      case 'PDF':
        return 'picture_as_pdf';
      case 'Assignment':
        return 'assignment';
      default:
        return 'quiz';
    }
  }

  typeBadgeClass(type: ContentType): string {
    switch (type) {
      case 'Video':
        return 'ss-badge--purple';
      case 'PDF':
        return 'ss-badge--danger';
      case 'Assignment':
        return 'ss-badge--warning';
      default:
        return 'ss-badge--info';
    }
  }

  deleteItem(item: ContentItem): void {
    this.contentService.deleteItem(item.id);
  }
}
