import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';
  message = 'Test nalog: pera / 123456';
  success = false;

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    const result = this.authService.login(this.username, this.password);
    this.message = result.message;
    this.success = result.success;

    if (result.success) {
      void this.router.navigate(['/']);
    }
  }
}
