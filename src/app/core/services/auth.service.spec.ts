import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('should log in and track the authenticated state', () => {
    expect(service.isAuthenticated()).toBeFalse();

    const loggedIn = service.login('admin@skillsphere.com', 'admin123');

    expect(loggedIn).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
  });

  it('should clear the authenticated state on logout', () => {
    service.login('admin@skillsphere.com', 'admin123');
    service.logout();

    expect(service.isAuthenticated()).toBeFalse();
  });
});
