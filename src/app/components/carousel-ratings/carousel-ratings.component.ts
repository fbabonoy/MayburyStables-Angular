import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Review } from '../../models/interfaces';

@Component({
  selector: 'app-carousel-ratings',
  imports: [CommonModule],
  templateUrl: './carousel-ratings.component.html',
  styleUrl: './carousel-ratings.component.scss'
})
export class CarouselRatingsComponent implements OnInit, OnDestroy {
  reviews: Review[] = [];
  currentIndex = 0;
  intervalId: any;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.reviews = this.dataService.getReviews().items;
    this.startCarousel();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % Math.ceil(this.reviews.length / 3);
  }

  goToSlide(index: number) {
    this.currentIndex = index;
    // Restart the timer when user manually navigates
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.startCarousel();
    }
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
