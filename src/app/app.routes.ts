import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MeetTheHerdComponent } from './pages/meet-the-herd/meet-the-herd.component';
import { AdminComponent } from './pages/admin/admin.component';
import { FaqsComponent } from './pages/faqs/faqs.component';
import { BookNowComponent } from './pages/book-now/book-now.component';
import { TeamComponent } from './pages/team/team.component';
import { CampsComponent } from './pages/camps/camps.component';
import { PonyRidesComponent } from './pages/pony-rides/pony-rides.component';
import { TrailRidesComponent } from './pages/trail-rides/trail-rides.component';
import { LessonsComponent } from './pages/lessons/lessons.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'meet-the-herd', component: MeetTheHerdComponent },
  { path: 'team', component: TeamComponent },
  { path: 'camps', component: CampsComponent },
  { path: 'pony-rides', component: PonyRidesComponent },
  { path: 'trail-rides', component: TrailRidesComponent },
  { path: 'lessons', component: LessonsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'faqs', component: FaqsComponent },
  { path: 'book-now', component: BookNowComponent },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: '' }
];
