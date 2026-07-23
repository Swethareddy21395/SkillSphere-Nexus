export type EnrollmentStatus = 'Enrolled' | 'In Progress' | 'Completed' | 'Overdue';

export interface Enrollment {
  id: string;
  employeeName: string;
  employeeAvatar?: string;
  department: string;
  course: string;
  courseId: string;
  status: EnrollmentStatus;
  progress: number;
  enrolledDate: string;
  dueDate: string;
}
