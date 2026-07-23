import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CompletionService } from '../../../core/services/completion.service';

@Component({
  selector: 'app-completion',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, MatButtonModule, MatTooltipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './completion.component.html',
  styleUrl: './completion.component.scss',
})
export class CompletionComponent {
  private readonly completionService = inject(CompletionService);
  readonly records = this.completionService.records;

  readonly searchTerm = signal('');

  readonly filtered = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.records();
    return this.records().filter(
      (r) =>
        r.courseName.toLowerCase().includes(term) ||
        r.employeeName.toLowerCase().includes(term)
    );
  });

  scoreClass(score: number): string {
    if (score >= 90) return 'ss-badge--success';
    if (score >= 75) return 'ss-badge--info';
    return 'ss-badge--warning';
  }
}
