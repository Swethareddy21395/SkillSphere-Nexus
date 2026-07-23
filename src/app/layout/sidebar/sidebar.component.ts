import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { LayoutService } from '../../core/services/layout.service';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly layout = inject(LayoutService);
  private readonly auth = inject(AuthService);

  readonly mainNav: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Courses', icon: 'menu_book', route: '/courses' },
    { label: 'Enrollments', icon: 'how_to_reg', route: '/enrollments' },
    { label: 'Learning Paths', icon: 'route', route: '/learning-paths' },
    { label: 'Progress', icon: 'insights', route: '/progress' },
    { label: 'Content', icon: 'perm_media', route: '/content' },
    { label: 'Completion', icon: 'emoji_events', route: '/completion' },
    { label: 'Analytics', icon: 'query_stats', route: '/dashboard' },
  ];

  readonly bottomNav: NavItem[] = [
    { label: 'Settings', icon: 'settings', route: '/dashboard' },
    { label: 'Profile', icon: 'account_circle', route: '/dashboard' },
    { label: 'Logout', icon: 'logout', route: '/login' },
  ];

  logout(): void {
    this.auth.logout();
  }
}
