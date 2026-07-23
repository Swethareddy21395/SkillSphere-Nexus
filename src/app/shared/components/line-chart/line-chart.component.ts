import { ChangeDetectionStrategy, Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface LineChartPoint {
  label: string;
  value: number;
}

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.viewBox]="'0 0 ' + width + ' ' + height" class="line-chart" preserveAspectRatio="none">
      <defs>
        <linearGradient [attr.id]="gradientId()" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" [attr.stop-color]="color" stop-opacity="0.28" />
          <stop offset="100%" [attr.stop-color]="color" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g *ngFor="let l of gridLines">
        <line [attr.x1]="padding" [attr.y1]="l" [attr.x2]="width - padding" [attr.y2]="l" class="grid-line" />
      </g>
      <path [attr.d]="areaPath()" [attr.fill]="'url(#' + gradientId() + ')'" stroke="none"></path>
      <path [attr.d]="linePath()" fill="none" [attr.stroke]="color" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
      <g *ngFor="let p of points(); let i = index">
        <circle [attr.cx]="p.x" [attr.cy]="p.y" r="4.5" [attr.fill]="'#fff'" [attr.stroke]="color" stroke-width="2.5"></circle>
        <text [attr.x]="p.x" [attr.y]="height - 8" class="axis-label">{{ data[i].label }}</text>
      </g>
    </svg>
  `,
  styleUrl: './line-chart.component.scss',
})
export class LineChartComponent {
  @Input() data: LineChartPoint[] = [];
  @Input() color = '#6A1B9A';
  @Input() width = 560;
  @Input() height = 240;

  readonly padding = 32;

  gradientId(): string {
    return 'lineGradient-' + Math.abs(this.hashColor());
  }

  private hashColor(): number {
    return this.color.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  }

  get gridLines(): number[] {
    const top = 20;
    const bottom = this.height - 30;
    const step = (bottom - top) / 3;
    return [top, top + step, top + step * 2, bottom];
  }

  points(): { x: number; y: number }[] {
    if (!this.data.length) return [];
    const max = Math.max(...this.data.map((d) => d.value)) * 1.15 || 1;
    const min = Math.min(...this.data.map((d) => d.value)) * 0.85;
    const top = 20;
    const bottom = this.height - 30;
    const innerWidth = this.width - this.padding * 2;
    const step = innerWidth / (this.data.length - 1 || 1);
    return this.data.map((d, i) => {
      const ratio = (d.value - min) / (max - min || 1);
      return {
        x: this.padding + step * i,
        y: bottom - ratio * (bottom - top),
      };
    });
  }

  linePath(): string {
    const pts = this.points();
    if (!pts.length) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  }

  areaPath(): string {
    const pts = this.points();
    if (!pts.length) return '';
    const bottom = this.height - 30;
    const first = pts[0];
    const last = pts[pts.length - 1];
    return `M ${first.x} ${bottom} ` + pts.map((p) => `L ${p.x} ${p.y}`).join(' ') + ` L ${last.x} ${bottom} Z`;
  }
}
