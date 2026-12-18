import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private userService: UserService, private router: Router) {}

  register(): void {
    if (this.loading) return;
    this.loading = true;
    this.errorMessage = '';
    this.userService.createUser({
      fullName: this.fullName.trim(),
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Register failed:', error);
        this.errorMessage = 'Could not create the account.';
        this.loading = false;
      }
    });
  }
}
