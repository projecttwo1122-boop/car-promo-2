import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { ThankYouPage } from './pages/thank-you.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage
  },
  {
    path: 'thank-you',
    component: ThankYouPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];
