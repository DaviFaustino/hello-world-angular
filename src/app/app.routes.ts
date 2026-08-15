import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
    {
        path: '',
        // component: () => import('./app/app').then((m) => m.App),
        component: Home
    },
    {
        path: 'home',
        component: Home
    }
];
