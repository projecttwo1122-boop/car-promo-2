import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { ThankYouPage } from './pages/thank-you.page';
import { PrivacyPage } from './pages/privacy.page';
import { TermsPage } from './pages/terms.page';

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
    path: 'privacy',
    component: PrivacyPage
  },
  {
    path: 'terms',
    component: TermsPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];
