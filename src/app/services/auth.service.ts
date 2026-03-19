import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = [
    {
      id: 1,
      firstName: 'Pera',
      lastName: 'Perić',
      email: 'pera@example.com',
      phone: '0601234567',
      address: 'Kruševac',
      favoriteToyTypes: ['slagalica', 'edukativna'],
      username: 'pera',
      password: '123456'
    }
  ];

  private currentUser: User | null = null;

  register(user: User): { success: boolean; message: string } {
    const exists = this.users.some((item) => item.username === user.username || item.email === user.email);
    if (exists) {
      return { success: false, message: 'Korisničko ime ili email već postoje.' };
    }

    this.users.push(structuredClone(user));
    return { success: true, message: 'Registracija je uspešna. Sada se možete prijaviti.' };
  }

  login(username: string, password: string): { success: boolean; message: string } {
    const user = this.users.find((item) => item.username === username && item.password === password);
    if (!user) {
      return { success: false, message: 'Pogrešno korisničko ime ili lozinka.' };
    }

    this.currentUser = structuredClone(user);
    return { success: true, message: 'Uspešno ste prijavljeni.' };
  }

  logout(): void {
    this.currentUser = null;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUser ? structuredClone(this.currentUser) : null;
  }

  updateProfile(user: User): void {
    const index = this.users.findIndex((item) => item.id === user.id);
    if (index !== -1) {
      this.users[index] = structuredClone(user);
      this.currentUser = structuredClone(user);
    }
  }
}
