import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DonutSegment {
  category: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="donut-wrap">
      <svg viewBox="0 0 42 42" class="donut">
        <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#EEF0F5" stroke-width="5"></circle>
        <circle
          *ngFor="let seg of segments(); trackBy: trackByCategory"
          cx="21" cy="21" r="15.9" fill="transparent"
          [attr.stroke]="seg.color"
          stroke-width="5"
          [attr.stroke-dasharray]="seg.dash + ' ' + (100 - seg.dash)"
          [attr.stroke-dashoffset]="seg.offset"
          stroke-linecap="round"
        ></circle>
        <text x="21" y="19.5" class="donut-center-value">{{ centerValue }}</text>
        <text x="21" y="25.5" class="donut-center-label">{{ centerLabel }}</text>
      </svg>
      <div class="donut-legend">
        <div class="legend-item" *ngFor="let d of data">
          <span class="dot" [style.background]="d.color"></span>
          <span class="legend-label">{{ d.category }}</span>
          <span class="legend-value">{{ d.value }}%</span>
        </div>
      </div>
    </div>
  `,
  styleUrl: './donut-chart.component.scss',
})
export class DonutChartComponent {
  @Input() data: DonutSegment[] = [];
  @Input() centerValue = '';
  @Input() centerLabel = '';

  trackByCategory(_: number, seg: { category: string }): string {
    return seg.category;
  }

  segments(): { category: string; color: string; dash: number; offset: number }[] {
    const total = this.data.reduce((sum, d) => sum + d.value, 0) || 1;
    let cumulative = 0;
    return this.data.map((d) => {
      const dash = (d.value / total) * 100;
      const offset = 25 - cumulative;
      cumulative += dash;
      return { category: d.category, color: d.color, dash, offset };
    });
  }
}
