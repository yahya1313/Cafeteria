import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private credentials: string | null = null;
  private authenticated = false;
  private currentUser: User | null = null;

  // Only prepares the credentials. They are accepted after a successful response.
  login(email: string, password: string): void {
    this.authenticated = false;
    this.currentUser = null;
    this.credentials = btoa(email + ':' + password);
  }

  getCredentials(): string | null {
    return this.credentials;
  }

  markAuthenticated(user: User): void {
    this.currentUser = user;
    this.authenticated = this.credentials !== null;
  }

  getUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.authenticated;
  }

  logout(): void {
    this.credentials = null;
    this.authenticated = false;
    this.currentUser = null;
  }
}
