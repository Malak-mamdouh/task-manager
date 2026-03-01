import { Routes } from '@angular/router';

export const routes: Routes = [
    {   path: '' , 
        loadComponent: () => import('./core/layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
        children: [
            {
                path: '',
                redirectTo: 'tasks',
                pathMatch:'full'
            },
            {
                path: 'tasks',
                loadChildren: () => import('./features/dashboard/tasks/tasks.routes').then(m => m.TASKS_ROUTES)
            },
            {
                path:'analytics',
                loadChildren: ()=> import('./features/dashboard/analytics/analytics-routes').then(m => m.ANALYTICS_ROUTES)
            },
            {
                path: '**',
                redirectTo: 'tasks'
            }
        ]
    }
];
