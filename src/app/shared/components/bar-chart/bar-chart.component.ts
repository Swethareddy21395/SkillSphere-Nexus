import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BarChartPoint {
  label: string;
  value: number;
}

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bar-chart">
      <div class="bar-col" *ngFor="let d of data">
        <div class="bar-track">
          <div class="bar-fill" [style.height.%]="pct(d.value)" [style.background]="color"></div>
        </div>
        <span class="bar-value">{{ d.value }}</span>
        <span class="bar-label">{{ d.label }}</span>
      </div>
    </div>
  `,
  styleUrl: './bar-chart.component.scss',
})
export class BarChartComponent {
  @Input() data: BarChartPoint[] = [];
  @Input() color = '#6A1B9A';

  pct(value: number): number {
    const max = Math.max(...this.data.map((d) => d.value), 1) * 1.1;
    return Math.max((value / max) * 100, 4);
  }
}
