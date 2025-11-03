import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { FAQ } from '../../models/interfaces';

@Component({
  selector: 'app-faqs',
  imports: [CommonModule],
  templateUrl: './faqs.component.html',
  styleUrl: './faqs.component.scss'
})
export class FaqsComponent implements OnInit {
  faqs: FAQ[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.faqs = this.dataService.getFAQs().questions;
  }
}
