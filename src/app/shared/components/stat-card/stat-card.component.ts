import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat-card ss-card ss-card--hover fade-in">
      <div class="stat-icon" [class]="'accent-' + accent">
        <mat-icon>{{ icon }}</mat-icon>
      </div>
      <div class="stat-body">
        <p class="stat-value">{{ value }}</p>
        <p class="stat-label">{{ label }}</p>
        <div class="stat-trend" [class.positive]="trend > 0" [class.negative]="trend < 0">
          <mat-icon>{{ trend > 0 ? 'trending_up' : trend < 0 ? 'trending_down' : 'fiber_manual_record' }}</mat-icon>
          <span>{{ trendText }}</span>
        </div>
      </div>
    </div>
  `,
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() icon = 'insights';
  @Input() trend = 0;
  @Input() trendLabel = '';
  @Input() accent: 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'teal' = 'purple';

  get trendText(): string {
    const sign = this.trend > 0 ? '+' : this.trend < 0 ? '-' : '';
    const precision = Number.isInteger(this.trend) ? 0 : 1;
    const formattedTrend = `${sign}${Math.abs(this.trend).toFixed(precision)}`;

    return `${formattedTrend}%${this.trendLabel ? ` ${this.trendLabel}` : ''}`;
  }
}
