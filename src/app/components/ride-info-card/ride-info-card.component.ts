import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Service } from '../../models/interfaces';

@Component({
  selector: 'app-ride-info-card',
  imports: [CommonModule],
  templateUrl: './ride-info-card.component.html',
  styleUrl: './ride-info-card.component.scss'
})
export class RideInfoCardComponent implements OnInit {
  services: Service[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.services = this.dataService.getServices().sections;
  }
}
