export interface WeeklyActivity {
  day: string;
  hours: number;
}

export interface DeadlineItem {
  course: string;
  date: string;
  daysLeft: number;
}

export interface TimelineEvent {
  title: string;
  description: string;
  date: string;
  icon: string;
}

export interface CertificateItem {
  id: string;
  courseName: string;
  issuedDate: string;
  score: number;
}

export interface ProgressStats {
  completedCourses: number;
  pendingCourses: number;
  averageScore: number;
  currentStreak: number;
  certificatesEarned: number;
  weeklyActivity: WeeklyActivity[];
  upcomingDeadlines: DeadlineItem[];
  timeline: TimelineEvent[];
  certificates: CertificateItem[];
}
