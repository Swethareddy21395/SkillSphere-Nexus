import { Injectable, computed, signal } from '@angular/core';
import { ContentItem, ContentType } from '../interfaces/content.interface';
import contentData from '../mock-data/content.mock.json';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly _items = signal<ContentItem[]>(contentData as ContentItem[]);
  readonly items = this._items.asReadonly();

  readonly types = computed<ContentType[]>(() => ['Video', 'PDF', 'Assignment', 'Quiz']);

  deleteItem(id: string): void {
    this._items.update((list) => list.filter((i) => i.id !== id));
  }
}
