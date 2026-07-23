import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CourseService } from '../../../core/services/course.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule, MatProgressBarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.scss',
})
export class CourseDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly courseService = inject(CourseService);

  readonly courseId = signal(this.route.snapshot.paramMap.get('id') ?? '');
  readonly course = computed(() => this.courseService.getById(this.courseId()));
  readonly related = computed(() => {
    const c = this.course();
    return c ? this.courseService.getRelated(c) : [];
  });

  readonly completedModules = computed(
    () => this.course()?.modules.filter((m) => m.completed).length ?? 0
  );

  goToCourse(id: string): void {
    this.router.navigate(['/courses', id]);
  }

  back(): void {
    this.router.navigate(['/courses']);
  }
}
