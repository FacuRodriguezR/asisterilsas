import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [

    {
        path: 'home',
        component: HomeComponent
    },
    {
      path: 'contact',
      component: Contact
    },
    {
        path: '**',
        redirectTo: 'home'
    }


];
