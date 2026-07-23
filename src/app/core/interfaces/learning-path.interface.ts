export interface LearningPathCourse {
  name: string;
  completed: boolean;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  icon: string;
  courses: LearningPathCourse[];
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  enrolledCount: number;
  estimatedDuration: string;
}
