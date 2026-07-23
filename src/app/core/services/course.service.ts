import { Injectable, computed, signal } from '@angular/core';
import { Course } from '../interfaces/course.interface';
import coursesData from '../mock-data/courses.mock.json';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly _courses = signal<Course[]>(coursesData as Course[]);
  readonly courses = this._courses.asReadonly();

  readonly totalCourses = computed(() => this._courses().length);
  readonly categories = computed(() =>
    Array.from(new Set(this._courses().map((c) => c.category)))
  );

  getById(id: string): Course | undefined {
    return this._courses().find((c) => c.id === id);
  }

  addCourse(course: Course): void {
    this._courses.update((list) => [course, ...list]);
  }

  deleteCourse(id: string): void {
    this._courses.update((list) => list.filter((c) => c.id !== id));
  }

  updateCourse(updated: Course): void {
    this._courses.update((list) =>
      list.map((c) => (c.id === updated.id ? updated : c))
    );
  }

  getRelated(course: Course): Course[] {
    return this._courses().filter((c) => course.relatedCourseIds.includes(c.id));
  }
}
