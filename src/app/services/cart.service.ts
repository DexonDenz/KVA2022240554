import { Injectable } from '@angular/core';
import { ReservationItem } from '../models/reservation-item';
import { Toy, ToyStatus } from '../models/toy';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: ReservationItem[] = [];

  getItems(): ReservationItem[] {
    return structuredClone(this.items);
  }

  addToCart(toy: Toy): void {
    const existing = this.items.find((item) => item.toy.id === toy.id && item.toy.status === 'rezervisano');

    if (existing) {
      existing.quantity += 1;
      return;
    }

    this.items.push({
      id: Date.now() + Math.floor(Math.random() * 1000),
      toy: { ...structuredClone(toy), status: 'rezervisano' },
      quantity: 1,
      reservedAt: new Date().toISOString()
    });
  }

  removeItem(itemId: number): void {
    this.items = this.items.filter((item) => item.id !== itemId);
  }

  updateQuantity(itemId: number, quantity: number): void {
    const item = this.items.find((entry) => entry.id === itemId);
    if (item && quantity > 0) {
      item.quantity = quantity;
    }
  }

  updateStatus(itemId: number, status: ToyStatus): void {
    const item = this.items.find((entry) => entry.id === itemId);
    if (item) {
      item.toy.status = status;
    }
  }

  addRating(itemId: number, rating: number): void {
    const item = this.items.find((entry) => entry.id === itemId);
    if (item) {
      item.userRating = rating;
      item.toy.rating = rating;
    }
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.toy.price * item.quantity, 0);
  }
}
