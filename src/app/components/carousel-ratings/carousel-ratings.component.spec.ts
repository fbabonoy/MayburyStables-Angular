import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselRatingsComponent } from './carousel-ratings.component';

describe('CarouselRatingsComponent', () => {
  let component: CarouselRatingsComponent;
  let fixture: ComponentFixture<CarouselRatingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselRatingsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarouselRatingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
