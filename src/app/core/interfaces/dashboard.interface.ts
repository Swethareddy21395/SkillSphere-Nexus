export interface DashboardStat {
  label: string;
  value: string;
  icon: string;
  trend: number;
  trendLabel: string;
  accent: 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'teal';
}

export interface CategoryBreakdown {
  category: string;
  value: number;
  color: string;
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface ActivityItem {
  id: string;
  employeeName: string;
  action: string;
  target: string;
  time: string;
  icon: string;
}

export interface DashboardData {
  stats: DashboardStat[];
  completionTrend: TrendPoint[];
  monthlyEnrollments: TrendPoint[];
  courseCategories: CategoryBreakdown[];
  progressDistribution: CategoryBreakdown[];
  recentActivities: ActivityItem[];
}
