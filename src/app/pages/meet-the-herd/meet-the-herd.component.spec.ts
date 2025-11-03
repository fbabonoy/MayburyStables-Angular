import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetTheHerdComponent } from './meet-the-herd.component';

describe('MeetTheHerdComponent', () => {
  let component: MeetTheHerdComponent;
  let fixture: ComponentFixture<MeetTheHerdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetTheHerdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetTheHerdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
