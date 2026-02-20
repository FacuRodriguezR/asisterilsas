import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { Contact } from './pages/contact/contact';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { ServicesComponent } from './pages/services/services.component';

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
        path: 'about-us',
        component: AboutUsComponent
    },
    {
        path: 'services',
        component: ServicesComponent
    },
    {
        path: '**',
        redirectTo: 'home'
    }


];
