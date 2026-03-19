import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Toy } from '../../models/toy';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { ToyService } from '../../services/toy.service';

@Component({
  selector: 'app-toy-details',
  templateUrl: './toy-details.component.html',
  styleUrl: './toy-details.component.css'
})
export class ToyDetailsComponent implements OnInit {
  toy?: Toy;

  constructor(
    private route: ActivatedRoute,
    private toyService: ToyService,
    private authService: AuthService,
    private cartService: CartService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.toy = this.toyService.getById(id);
  }

  reserveToy(): void {
    if (!this.toy) {
      return;
    }

    if (!this.authService.isLoggedIn()) {
      this.notificationService.setMessage('Morate biti prijavljeni da biste rezervisali igračku.');
      void this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(this.toy);
    this.notificationService.setMessage(`Uspešno ste rezervisali igračku \"${this.toy.name}\".`);
    void this.router.navigate(['/cart']);
  }
}
