import { Injectable } from '@angular/core';
import { TOYS } from '../data/toys-data';
import { SearchCriteria } from '../models/search-criteria';
import { Toy } from '../models/toy';

@Injectable({
  providedIn: 'root'
})
export class ToyService {
  private toys: Toy[] = TOYS;

getAll(): Toy[] {
  return this.toys;
}

getById(id: number): Toy | undefined {
  return this.toys.find((item) => item.id === id);
}

addReview(toyId: number, authorName: string, stars: number): void {
  const toy = this.getById(toyId);

  if (!toy) return;

  const newReview = {
    id: Date.now(),
    authorName,
    comment: 'Lorem ipsum',
    stars,
    createdAt: new Date().toISOString().split('T')[0]
  };

  toy.reviews.push(newReview);

  const total = toy.reviews.reduce((sum, r) => sum + r.stars, 0);
  toy.rating = Number((total / toy.reviews.length).toFixed(1));
}

  search(criteria: SearchCriteria): Toy[] {
    return this.toys.filter((toy) => {
      const matchesName = !criteria.name || toy.name.toLowerCase().includes(criteria.name.toLowerCase());
      const matchesDescription = !criteria.description || toy.description.toLowerCase().includes(criteria.description.toLowerCase());
      const matchesType = !criteria.type || toy.type === criteria.type;
      const matchesAge = !criteria.ageRange || toy.ageRange.toLowerCase().includes(criteria.ageRange.toLowerCase());
      const matchesGroup = !criteria.targetGroup || toy.targetGroup === criteria.targetGroup;
      const matchesDate = !criteria.productionDate || toy.productionDate === criteria.productionDate;
      const matchesMin = criteria.minPrice == null || toy.price >= criteria.minPrice;
      const matchesMax = criteria.maxPrice == null || toy.price <= criteria.maxPrice;
      const matchesReview = !criteria.reviewText || toy.reviews.some((review) => review.comment.toLowerCase().includes(criteria.reviewText.toLowerCase()));

      return matchesName && matchesDescription && matchesType && matchesAge && matchesGroup && matchesDate && matchesMin && matchesMax && matchesReview;
    }).map((toy) => structuredClone(toy));
  }

  updateToy(updatedToy: Toy): void {
    const index = this.toys.findIndex((toy) => toy.id === updatedToy.id);
    if (index !== -1) {
      this.toys[index] = structuredClone(updatedToy);
    }
  }
}
