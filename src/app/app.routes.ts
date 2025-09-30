import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AldiProductsComponent } from './components/aldi-products/aldi-products.component';
import { KauflandProductsComponent } from './components/kaufland-products/kaufland-products.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'aldi', component: AldiProductsComponent },
    { path: 'kaufland', component: KauflandProductsComponent },
    { path: '**', redirectTo: '' }
];
