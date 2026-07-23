import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CourseService } from '../../../../core/services/course.service';
import { Course } from '../../../../core/interfaces/course.interface';

@Component({
  selector: 'app-add-course-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-course-dialog.component.html',
  styleUrl: './add-course-dialog.component.scss',
})
export class AddCourseDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<AddCourseDialogComponent>);
  private readonly courseService = inject(CourseService);

  readonly difficulties = ['Beginner', 'Intermediate', 'Advanced'] as const;
  readonly formats = ['Online', 'Workshop', 'Webinar', 'Bootcamp'] as const;

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    instructor: ['', Validators.required],
    category: ['', Validators.required],
    duration: ['', Validators.required],
    difficulty: ['Beginner' as (typeof this.difficulties)[number], Validators.required],
    format: ['Online' as (typeof this.formats)[number], Validators.required],
    description: ['', Validators.required],
  });

  close(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const newCourse: Course = {
      id: 'c-' + Math.floor(1000 + Math.random() * 9000),
      title: v.title,
      thumbnail: `https://picsum.photos/seed/${encodeURIComponent(v.title)}/400/240`,
      instructor: v.instructor,
      instructorTitle: 'Subject Matter Expert',
      duration: v.duration,
      rating: 0,
      reviewCount: 0,
      difficulty: v.difficulty,
      category: v.category,
      format: v.format,
      studentsEnrolled: 0,
      description: v.description,
      skillsCovered: [],
      prerequisites: [],
      modules: [],
      reviews: [],
      relatedCourseIds: [],
      progress: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this.courseService.addCourse(newCourse);
    this.dialogRef.close(newCourse);
  }
}
