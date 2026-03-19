import { Component, OnInit } from '@angular/core';
import { SearchCriteria } from '../../models/search-criteria';
import { Toy } from '../../models/toy';
import { NotificationService } from '../../services/notification.service';
import { ToyService } from '../../services/toy.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  toys: Toy[] = [];
  notificationMessage = '';

  constructor(
    private toyService: ToyService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.toys = this.toyService.getAll();
    this.notificationMessage = this.notificationService.getMessage();
  }

  onSearch(criteria: SearchCriteria): void {
    this.toys = this.toyService.search(criteria);
  }

  clearMessage(): void {
    this.notificationService.clearMessage();
    this.notificationMessage = '';
  }
}
