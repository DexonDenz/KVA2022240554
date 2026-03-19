import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rating',
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.css'
})
export class RatingComponent {
  @Input() value = 0;

  getStars(): string[] {
    const rounded = Math.round(this.value);
    return Array.from({ length: 5 }, (_, index) => (index < rounded ? '★' : '☆'));
  }
}
