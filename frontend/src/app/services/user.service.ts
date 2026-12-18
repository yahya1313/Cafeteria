import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { UserAccount } from '../models/user-account.model';

export type UserForm = Omit<UserAccount, 'id'>;

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Protected endpoint: it doubles as our credential check.
  getMe(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/auth/me`);
  }

  getUsers(): Observable<UserAccount[]> {
    return this.http.get<UserAccount[]>(`${this.apiUrl}/users/get-users`);
  }

  // Public endpoint (sign-up)
  createUser(user: UserForm): Observable<unknown> {
    return this.http.post<unknown>(`${this.apiUrl}/users/create`, user);
  }

  updateUser(id: number, user: UserForm): Observable<UserAccount> {
    return this.http.patch<UserAccount>(`${this.apiUrl}/users/update-user-by-id/${id}`, user);
  }

  deleteUser(id: number): Observable<unknown> {
    return this.http.delete<unknown>(`${this.apiUrl}/users/delete-user-by-id/${id}`);
  }
}
