import { CanActivateFn, Router, Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';

const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? true : router.createUrlTree(['/login']);
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent),
    title: 'Login | SkillSphere Nexus',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/learning/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    title: 'Dashboard | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./features/learning/course-management/course-management.component').then(
        (m) => m.CourseManagementComponent
      ),
    title: 'Course Management | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./features/learning/course-details/course-details.component').then(
        (m) => m.CourseDetailsComponent
      ),
    title: 'Course Details | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'enrollments',
    loadComponent: () =>
      import('./features/learning/enrollment/enrollment.component').then((m) => m.EnrollmentComponent),
    title: 'Enrollment Tracking | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'learning-paths',
    loadComponent: () =>
      import('./features/learning/learning-paths/learning-paths.component').then(
        (m) => m.LearningPathsComponent
      ),
    title: 'Learning Paths | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'progress',
    loadComponent: () =>
      import('./features/learning/progress/progress.component').then((m) => m.ProgressComponent),
    title: 'Learning Progress | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'content',
    loadComponent: () =>
      import('./features/learning/content/content.component').then((m) => m.ContentComponent),
    title: 'Content Management | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  {
    path: 'completion',
    loadComponent: () =>
      import('./features/learning/completion/completion.component').then((m) => m.CompletionComponent),
    title: 'Course Completion | SkillSphere Nexus',
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'dashboard' },
];
