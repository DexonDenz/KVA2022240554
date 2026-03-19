import { Component, EventEmitter, Output } from '@angular/core';
import { SearchCriteria } from '../../models/search-criteria';

@Component({
  selector: 'app-search-filters',
  templateUrl: './search-filters.component.html',
  styleUrl: './search-filters.component.css'
})
export class SearchFiltersComponent {
  @Output() searchChange = new EventEmitter<SearchCriteria>();

  criteria: SearchCriteria = {
    name: '',
    description: '',
    type: '',
    ageRange: '',
    targetGroup: '',
    productionDate: '',
    minPrice: null,
    maxPrice: null,
    reviewText: ''
  };

  submitSearch(): void {
    this.searchChange.emit({ ...this.criteria });
  }

  reset(): void {
    this.criteria = {
      name: '',
      description: '',
      type: '',
      ageRange: '',
      targetGroup: '',
      productionDate: '',
      minPrice: null,
      maxPrice: null,
      reviewText: ''
    };
    this.submitSearch();
  }
}
