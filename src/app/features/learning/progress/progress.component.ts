import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ProgressService } from '../../../core/services/progress.service';
import { BarChartComponent } from '../../../shared/components/bar-chart/bar-chart.component';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatTooltipModule, BarChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss',
})
export class ProgressComponent {
  private readonly progressService = inject(ProgressService);
  readonly stats = this.progressService.stats;

  readonly weeklyActivityBars = () =>
    this.stats().weeklyActivity.map((w) => ({ label: w.day, value: w.hours }));

  circumference = 2 * Math.PI * 54;

  dashOffset(pct: number): number {
    return this.circumference - (pct / 100) * this.circumference;
  }
}
