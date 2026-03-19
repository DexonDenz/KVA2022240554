import { Component, OnInit } from '@angular/core';
import { ReservationItem } from '../../models/reservation-item';
import { CartService } from '../../services/cart.service';
import { ToyService } from '../../services/toy.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  items: ReservationItem[] = [];

constructor(
  private cartService: CartService,
  private toyService: ToyService
) {}

  ngOnInit(): void {
    this.refreshItems();
  }

  refreshItems(): void {
    this.items = this.cartService.getItems();
  }

  updateQuantity(itemId: number, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.cartService.updateQuantity(itemId, value);
    this.refreshItems();
  }

  setStatus(itemId: number, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as 'rezervisano' | 'pristiglo' | 'otkazano';
    this.cartService.updateStatus(itemId, status);
    this.refreshItems();
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId);
    this.refreshItems();
  }

rateItem(item: ReservationItem, event: Event): void {
  const rating = Number((event.target as HTMLSelectElement).value);

  if (rating > 0) {
    this.cartService.addRating(item.id, rating);

    this.toyService.addReview(
      item.toy.id,
      'Korisnik',
      rating
    );

    this.refreshItems();
  }
}

  canEdit(item: ReservationItem): boolean {
    return item.toy.status === 'rezervisano';
  }

  canDelete(item: ReservationItem): boolean {
    return item.toy.status === 'pristiglo';
  }

  canRate(item: ReservationItem): boolean {
    return item.toy.status === 'pristiglo';
  }

  totalPrice(): number {
    return this.cartService.getTotalPrice();
  }
}
