import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Service } from '../../models/interfaces';

@Component({
  selector: 'app-about-us',
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent implements OnInit {
  aboutUs: any;
  services: Service[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.aboutUs = this.dataService.getAboutUs();
    this.services = this.dataService.getServices().sections;
  }

  trackByTitle(index: number, service: Service): string {
    return service.title;
  }
}
