import { Injectable, signal } from '@angular/core';
import { ProgressStats } from '../interfaces/progress.interface';
import progressData from '../mock-data/progress.mock.json';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly _stats = signal<ProgressStats>(progressData as ProgressStats);
  readonly stats = this._stats.asReadonly();
}
