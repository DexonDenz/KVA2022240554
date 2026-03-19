import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Toy } from '../../models/toy';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-toy-card',
  templateUrl: './toy-card.component.html',
  styleUrl: './toy-card.component.css'
})
export class ToyCardComponent {
  @Input({ required: true }) toy!: Toy;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  reserveToy(): void {
    if (!this.authService.isLoggedIn()) {
      this.notificationService.setMessage('Za rezervaciju igračke potrebno je da se prijavite.');
      void this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(this.toy);
    this.notificationService.setMessage(`Igračka \"${this.toy.name}\" je dodata u korpu rezervacija.`);
  }
}
