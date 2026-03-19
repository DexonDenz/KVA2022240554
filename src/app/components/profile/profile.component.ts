import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  favoriteTypesText = '';
  message = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.favoriteTypesText = this.user?.favoriteToyTypes.join(', ') ?? '';
  }

  save(): void {
    if (!this.user) {
      return;
    }

    this.user.favoriteToyTypes = this.favoriteTypesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    this.authService.updateProfile(this.user);
    this.message = 'Profil je uspešno sačuvan.';
  }
}
