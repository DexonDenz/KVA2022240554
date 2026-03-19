import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  user: User = {
    id: Date.now(),
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    favoriteToyTypes: [],
    username: '',
    password: ''
  };

  favoriteTypesText = '';
  message = '';
  success = false;

  constructor(private authService: AuthService, private router: Router) {}

  register(): void {
    this.user.favoriteToyTypes = this.favoriteTypesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    this.user.id = Date.now();

    const result = this.authService.register({ ...this.user });
    this.message = result.message;
    this.success = result.success;

    if (result.success) {
      void this.router.navigate(['/login']);
    }
  }
}
