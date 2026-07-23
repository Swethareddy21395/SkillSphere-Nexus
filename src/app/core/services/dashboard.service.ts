import { Injectable, signal } from '@angular/core';
import { DashboardData } from '../interfaces/dashboard.interface';
import dashboardData from '../mock-data/dashboard.mock.json';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly _data = signal<DashboardData>(dashboardData as DashboardData);
  readonly data = this._data.asReadonly();
}
