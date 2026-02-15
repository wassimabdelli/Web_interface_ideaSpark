import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AppService } from '../context/app.service';
import { AuthService } from '../services/auth.service';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  FileText, 
  LogOut, 
  Sun, 
  Moon,
  Globe
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-logo">
          <h1 class="logo-title">
            IdeaSpark
          </h1>
          <p class="logo-subtitle">
            Admin Dashboard
          </p>
        </div>

        <nav class="sidebar-nav">
          @for (item of menuItems; track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="nav-link-active"
              class="nav-link"
            >
              <lucide-icon [name]="item.icon" size="20"></lucide-icon>
              <span>{{ app.t(item.label) }}</span>
            </a>
          }
        </nav>

        <div class="sidebar-actions">
          <button
            (click)="app.toggleTheme()"
            class="action-button"
          >
            <lucide-icon [name]="app.theme() === 'light' ? MoonIcon : SunIcon" size="20"></lucide-icon>
            <span>{{ app.theme() === 'light' ? 'Dark' : 'Light' }} Mode</span>
          </button>

          <button
            (click)="app.toggleLanguage()"
            class="action-button"
          >
            <lucide-icon [name]="GlobeIcon" size="20"></lucide-icon>
            <span>{{ app.language() === 'en' ? 'Français' : 'English' }}</span>
          </button>

          <button
            class="action-button logout"
            (click)="logout()"
          >
            <lucide-icon [name]="LogoutIcon" size="20"></lucide-icon>
            <span>{{ app.t('nav.logout') }}</span>
          </button>
        </div>
      </aside>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }
    .layout {
      min-height: 100vh;
      display: flex;
      background-color: rgb(var(--background));
    }
    .sidebar {
      width: 260px;
      display: flex;
      flex-direction: column;
      background-color: rgb(var(--sidebar-bg));
      border-right: 1px solid rgb(var(--border));
    }
    .sidebar-logo {
      padding: 24px;
      border-bottom: 1px solid rgb(var(--border));
    }
    .logo-title {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: rgb(var(--primary));
    }
    .logo-subtitle {
      margin: 4px 0 0;
      font-size: 13px;
      color: rgb(var(--text-secondary));
    }
    .sidebar-nav {
      flex: 1;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      color: rgb(var(--sidebar-text));
      text-decoration: none;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .nav-link-active {
      background-color: rgba(var(--primary), 0.1);
      color: rgb(var(--primary));
      font-weight: 600;
    }
    .sidebar-actions {
      padding: 16px;
      border-top: 1px solid rgb(var(--border));
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .action-button {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      background: transparent;
      border: none;
      color: rgb(var(--sidebar-text));
      text-align: left;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }
    .action-button:hover {
      background-color: rgba(var(--border), 0.4);
    }
    .action-button.logout {
      color: rgb(var(--error));
    }
    .action-button.logout:hover {
      background-color: rgba(var(--error), 0.1);
    }
    .main-content {
      flex: 1;
      overflow: auto;
    }
  `]
})
export class DashboardLayoutComponent {
  app = inject(AppService);
  private router = inject(Router);
  private authService = inject(AuthService);

  DashboardIcon = LayoutDashboard;
  UsersIcon = Users;
  AdminsIcon = ShieldCheck;
  LogsIcon = FileText;
  LogoutIcon = LogOut;
  SunIcon = Sun;
  MoonIcon = Moon;
  GlobeIcon = Globe;

  menuItems = [
    { path: '/dashboard', icon: this.DashboardIcon, label: 'nav.dashboard' },
    { path: '/users', icon: this.UsersIcon, label: 'nav.users' },
    { path: '/admins', icon: this.AdminsIcon, label: 'nav.admins' },
    { path: '/logs', icon: this.LogsIcon, label: 'nav.logs' },
  ];

  logout() {
    this.authService.logout();
  }
}
