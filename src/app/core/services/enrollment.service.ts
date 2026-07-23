import { Injectable, computed, signal } from '@angular/core';
import { Enrollment, EnrollmentStatus } from '../interfaces/enrollment.interface';
import enrollmentsData from '../mock-data/enrollments.mock.json';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly _enrollments = signal<Enrollment[]>(enrollmentsData as Enrollment[]);
  readonly enrollments = this._enrollments.asReadonly();

  readonly departments = computed(() =>
    Array.from(new Set(this._enrollments().map((e) => e.department)))
  );
  readonly statuses = computed<EnrollmentStatus[]>(() => [
    'Enrolled',
    'In Progress',
    'Completed',
    'Overdue',
  ]);

  removeEnrollment(id: string): void {
    this._enrollments.update((list) => list.filter((e) => e.id !== id));
  }
}
