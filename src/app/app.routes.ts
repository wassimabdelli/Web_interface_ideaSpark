import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './pages/dashboard-layout.component';
import { DashboardComponent } from './pages/dashboard.component';
import { UsersComponent } from './pages/users.component';
import { AdminsComponent } from './pages/admins.component';
import { LogsComponent } from './pages/logs.component';
import { LoginComponent } from './pages/login.component';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: DashboardLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { 
        path: 'dashboard', 
        component: DashboardComponent 
      },
      { 
        path: 'users', 
        component: UsersComponent,
        canActivate: [AdminGuard]
      },
      { 
        path: 'admins', 
        component: AdminsComponent,
        canActivate: [AdminGuard]
      },
      { 
        path: 'logs', 
        component: LogsComponent,
        canActivate: [AdminGuard]
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
