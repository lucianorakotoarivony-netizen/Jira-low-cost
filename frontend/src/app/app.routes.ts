import { Routes } from '@angular/router';
import { Tasks } from './pages/tasks/tasks';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard),
    canActivate:[authGuard],
    children: [
      {
        path: 'tasks',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/tasks/tasks').then(m => m.Tasks)
          },
          {
            path: ':id',
            loadComponent: () => import('./pages/tasks-details/tasks-details').then(m => m.TasksDetails)
          }
        ]
      },
      {
        path: '',
        redirectTo: 'tasks',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];