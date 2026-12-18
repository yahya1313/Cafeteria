import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UserAccount } from '../models/user-account.model';
import { UserService, UserForm } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: UserAccount[] = [];
  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  editingId: number | null = null;
  form: UserForm = { fullName: '', email: '', password: '' };

  constructor(private userService: UserService,
              private authService: AuthService,
              private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (users: UserAccount[]) => {
        this.users = users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load users:', error);
        this.errorMessage = 'Could not load users.';
        this.loading = false;
      }
    });
  }

  isMe(user: UserAccount): boolean {
    return this.authService.getUser()?.id === user.id;
  }

  save(): void {
    if (this.saving) return;
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const editedId = this.editingId;
    const request$: Observable<unknown> = editedId === null
      ? this.userService.createUser(this.form)
      : this.userService.updateUser(editedId, this.form);

    request$.subscribe({
      next: () => {
        this.saving = false;
        // If I changed my own email/password my saved credentials are no longer valid.
        const me = this.authService.getUser();
        if (editedId !== null && me && me.id === editedId) {
          this.authService.logout();
          this.router.navigate(['/login']);
          return;
        }
        this.successMessage = editedId === null ? 'User added.' : 'User updated.';
        this.cancelEdit();
        this.loadUsers();
      },
      error: (error) => {
        console.error('Failed to save user:', error);
        this.errorMessage = 'Could not save the user.';
        this.saving = false;
      }
    });
  }

  startEdit(user: UserAccount): void {
    this.editingId = user.id;
    // the password is prefilled because the backend overwrites it on update
    this.form = { fullName: user.fullName, email: user.email, password: user.password };
    this.successMessage = '';
    this.errorMessage = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.form = { fullName: '', email: '', password: '' };
  }

  deleteUser(user: UserAccount): void {
    const mine = this.isMe(user);
    const text = mine ? 'Delete YOUR OWN account? You will be logged out.' : `Delete "${user.fullName}"?`;
    if (!confirm(text)) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        if (mine) {
          this.authService.logout();
          this.router.navigate(['/login']);
          return;
        }
        this.successMessage = 'User deleted.';
        this.loadUsers();
      },
      error: (error) => {
        console.error('Failed to delete user:', error);
        this.errorMessage = 'Could not delete the user (he may have orders).';
      }
    });
  }
}
