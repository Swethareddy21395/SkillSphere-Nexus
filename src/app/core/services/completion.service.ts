import { Injectable, signal } from '@angular/core';
import { CompletionRecord } from '../interfaces/completion.interface';
import completionData from '../mock-data/completion.mock.json';

@Injectable({ providedIn: 'root' })
export class CompletionService {
  private readonly _records = signal<CompletionRecord[]>(completionData as CompletionRecord[]);
  readonly records = this._records.asReadonly();
}
