import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { EnrollmentService } from '../../../core/services/enrollment.service';
import { Enrollment, EnrollmentStatus } from '../../../core/interfaces/enrollment.interface';

type SortKey = 'employeeName' | 'department' | 'course' | 'status' | 'progress';

@Component({
  selector: 'app-enrollment',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressBarModule,
    MatPaginatorModule,
    MatButtonModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enrollment.component.html',
  styleUrl: './enrollment.component.scss',
})
export class EnrollmentComponent {
  private readonly enrollmentService = inject(EnrollmentService);

  readonly allEnrollments = this.enrollmentService.enrollments;
  readonly departments = this.enrollmentService.departments;
  readonly statuses = this.enrollmentService.statuses;

  readonly searchTerm = signal('');
  readonly departmentFilter = signal('All');
  readonly statusFilter = signal<'All' | EnrollmentStatus>('All');
  readonly sortKey = signal<SortKey>('employeeName');
  readonly sortAsc = signal(true);

  readonly pageIndex = signal(0);
  readonly pageSize = signal(6);

  readonly filteredAndSorted = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const dept = this.departmentFilter();
    const status = this.statusFilter();
    const key = this.sortKey();
    const asc = this.sortAsc();

    let list = this.allEnrollments().filter((e) => {
      const matchesTerm =
        !term || e.employeeName.toLowerCase().includes(term) || e.course.toLowerCase().includes(term);
      const matchesDept = dept === 'All' || e.department === dept;
      const matchesStatus = status === 'All' || e.status === status;
      return matchesTerm && matchesDept && matchesStatus;
    });

    list = [...list].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return asc ? cmp : -cmp;
    });

    return list;
  });

  readonly pagedEnrollments = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredAndSorted().slice(start, start + this.pageSize());
  });

  toggleSort(key: SortKey): void {
    if (this.sortKey() === key) {
      this.sortAsc.update((v) => !v);
    } else {
      this.sortKey.set(key);
      this.sortAsc.set(true);
    }
  }

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  statusBadgeClass(status: EnrollmentStatus): string {
    switch (status) {
      case 'Completed':
        return 'ss-badge--success';
      case 'In Progress':
        return 'ss-badge--info';
      case 'Overdue':
        return 'ss-badge--danger';
      default:
        return 'ss-badge--neutral';
    }
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
