import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LearningPathService } from '../../../core/services/learning-path.service';

@Component({
  selector: 'app-learning-paths',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatProgressBarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './learning-paths.component.html',
  styleUrl: './learning-paths.component.scss',
})
export class LearningPathsComponent {
  private readonly pathService = inject(LearningPathService);
  readonly paths = this.pathService.paths;

  statusBadgeClass(status: string): string {
    switch (status) {
      case 'Completed':
        return 'ss-badge--success';
      case 'In Progress':
        return 'ss-badge--info';
      default:
        return 'ss-badge--neutral';
    }
  }
}
