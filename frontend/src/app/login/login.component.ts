import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService,
              private userService: UserService,
              private router: Router) {}

  login(): void {
    if (this.loading) return;
    this.loading = true;
    this.errorMessage = '';

    // 1) prepare credentials  2) call a protected endpoint  3) the interceptor adds the header
    this.authService.login(this.email, this.password);
    this.userService.getMe().subscribe({
      next: user => {
        this.authService.markAuthenticated(user);
        this.loading = false;
        this.password = '';
        this.router.navigate(['/products']);
      },
      error: () => {
        this.authService.logout();
        this.loading = false;
        this.errorMessage = 'Login failed. Check your email and password.';
      }
    });
  }
}
