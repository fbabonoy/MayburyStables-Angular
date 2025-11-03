import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'MayburyStables-Angular';
  displayBanner = false;
  pageTitle?: string;
  showLayout = true;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.updatePageSettings(event.url);
    });
  }

  private updatePageSettings(url: string) {
    this.displayBanner = url === '/';
    this.showLayout = url !== '/admin';
    
    switch (url) {
      case '/meet-the-herd':
        this.pageTitle = 'Meet The Herd';
        break;
      case '/faqs':
        this.pageTitle = 'Frequently Asked Questions';
        break;
      case '/book-now':
        this.pageTitle = 'Book Now';
        break;
      default:
        this.pageTitle = undefined;
    }
  }
}
