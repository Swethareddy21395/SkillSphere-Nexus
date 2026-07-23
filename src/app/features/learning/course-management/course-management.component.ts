import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CourseService } from '../../../core/services/course.service';
import { Course } from '../../../core/interfaces/course.interface';
import { AddCourseDialogComponent } from './add-course-dialog/add-course-dialog.component';

@Component({
  selector: 'app-course-management',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatMenuModule,
    MatTooltipModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './course-management.component.html',
  styleUrl: './course-management.component.scss',
})
export class CourseManagementComponent {
  private readonly courseService = inject(CourseService);
  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  readonly courses = this.courseService.courses;
  readonly categories = this.courseService.categories;

  readonly searchTerm = signal('');
  readonly categoryFilter = signal<string>('All');
  readonly difficultyFilter = signal<string>('All');

  readonly filteredCourses = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const category = this.categoryFilter();
    const difficulty = this.difficultyFilter();
    return this.courses().filter((c) => {
      const matchesTerm =
        !term || c.title.toLowerCase().includes(term) || c.instructor.toLowerCase().includes(term);
      const matchesCategory = category === 'All' || c.category === category;
      const matchesDifficulty = difficulty === 'All' || c.difficulty === difficulty;
      return matchesTerm && matchesCategory && matchesDifficulty;
    });
  });

  difficultyBadgeClass(difficulty: string): string {
    switch (difficulty) {
      case 'Beginner':
        return 'ss-badge--beginner';
      case 'Intermediate':
        return 'ss-badge--intermediate';
      default:
        return 'ss-badge--advanced';
    }
  }

  openAddCourseDialog(): void {
    this.dialog.open(AddCourseDialogComponent, {
      panelClass: 'ss-dialog-panel',
      autoFocus: false,
    });
  }

  viewCourse(course: Course): void {
    this.router.navigate(['/courses', course.id]);
  }

  editCourse(course: Course, event: Event): void {
    event.stopPropagation();
    this.dialog.open(AddCourseDialogComponent, { panelClass: 'ss-dialog-panel', autoFocus: false });
  }

  deleteCourse(course: Course, event: Event): void {
    event.stopPropagation();
    this.courseService.deleteCourse(course.id);
  }
}
