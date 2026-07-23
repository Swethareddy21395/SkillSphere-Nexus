import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticated = signal(false);

  isAuthenticated() {
    return this.authenticated();
  }

  login(email: string, password: string): boolean {
    if (!email || !password) {
      return false;
    }

    this.authenticated.set(true);
    return true;
  }

  logout(): void {
    this.authenticated.set(false);
  }
}
