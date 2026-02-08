import { Routes } from '@angular/router';
import { MainComponent } from './pages/main/main';
import { DashboardComponent } from './pages/dashboard/dashboard';

export const routes: Routes = [
    {
        path: '',
        component: MainComponent,
        children: [
            {
                path: '',
                component: DashboardComponent
            }
        ]
    }
];
