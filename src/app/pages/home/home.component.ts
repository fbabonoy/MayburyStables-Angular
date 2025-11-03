import { Component } from '@angular/core';
import { AboutUsComponent } from '../../components/about-us/about-us.component';
import { RideInfoCardComponent } from '../../components/ride-info-card/ride-info-card.component';
import { CarouselRatingsComponent } from '../../components/carousel-ratings/carousel-ratings.component';

@Component({
  selector: 'app-home',
  imports: [AboutUsComponent, RideInfoCardComponent, CarouselRatingsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
