import { Injectable, signal } from '@angular/core';
import { LearningPath } from '../interfaces/learning-path.interface';
import pathsData from '../mock-data/learning-paths.mock.json';

@Injectable({ providedIn: 'root' })
export class LearningPathService {
  private readonly _paths = signal<LearningPath[]>(pathsData as LearningPath[]);
  readonly paths = this._paths.asReadonly();

  getById(id: string): LearningPath | undefined {
    return this._paths().find((p) => p.id === id);
  }
}
