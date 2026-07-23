export type CourseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseFormat = 'Online' | 'Workshop' | 'Webinar' | 'Bootcamp';

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
}

export interface CourseReview {
  employeeName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  instructor: string;
  instructorTitle?: string;
  duration: string;
  rating: number;
  reviewCount: number;
  difficulty: CourseDifficulty;
  category: string;
  format: CourseFormat;
  studentsEnrolled: number;
  description: string;
  skillsCovered: string[];
  prerequisites: string[];
  modules: CourseModule[];
  reviews: CourseReview[];
  relatedCourseIds: string[];
  progress?: number;
  createdAt: string;
}
