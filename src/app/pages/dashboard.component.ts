import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../context/app.service';
import { 
  LucideAngularModule, 
  Users, 
  UserCheck, 
  UserX, 
  ShieldCheck, 
  TrendingUp, 
  Activity 
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="dashboard-page">
      <div class="page-header">
        <h1 class="page-title">
          {{ app.t('dashboard.overview') }}
        </h1>
        <p class="page-subtitle">
          Welcome to IdeaSpark Admin Dashboard
        </p>
      </div>

      <div class="stats-grid">
        @for (stat of stats; track stat.label) {
          <div class="stat-card">
            <div class="stat-card-header">
              <div
                class="stat-icon"
                [ngStyle]="{ 'background-color': 'rgba(' + stat.color + ', 0.1)' }"
              >
                <lucide-icon
                  [name]="stat.icon"
                  size="24"
                  [ngStyle]="{ color: 'rgb(' + stat.color + ')' }"
                ></lucide-icon>
              </div>
              <span
                class="stat-change"
                [ngClass]="stat.change.startsWith('+') ? 'positive' : 'negative'"
              >
                {{ stat.change }}
              </span>
            </div>
            <p class="stat-label">
              {{ app.t(stat.label) }}
            </p>
            <p class="stat-value">
              {{ stat.value }}
            </p>
          </div>
        }
      </div>

      <div class="charts-grid">
        <div class="chart-card">
          <div class="chart-header">
            <lucide-icon [name]="TrendingUpIcon" size="20" class="chart-header-icon"></lucide-icon>
            <h3 class="chart-title">
              {{ app.t('dashboard.userGrowth') }}
            </h3>
          </div>

          <div class="mock-area-chart">
            <div class="chart-grid-lines"></div>
            @for (item of growthData; track item.month) {
              <div class="chart-column">
                <div class="chart-bar-wrapper">
                  <div
                    class="area-bar"
                    [ngStyle]="{ height: item.value + '%' }"
                  ></div>
                  <div class="chart-tooltip">
                    {{ item.value * 40 }} users
                  </div>
                </div>
                <span class="chart-x-label">{{ item.month }}</span>
              </div>
            }
          </div>
        </div>

        <div class="chart-card">
          <div class="chart-header">
            <lucide-icon [name]="ActivityIcon" size="20" class="chart-header-icon"></lucide-icon>
            <h3 class="chart-title">
              {{ app.t('dashboard.activityTrend') }}
            </h3>
          </div>

          <div class="mock-bar-chart">
            <div class="chart-grid-lines"></div>
            @for (item of activityData; track item.day) {
              <div class="chart-column">
                <div class="chart-bar-wrapper">
                  <div
                    class="bar"
                    [ngStyle]="{ height: item.value + '%' }"
                  ></div>
                  <div class="chart-tooltip">
                    {{ item.value * 2 }} actions
                  </div>
                </div>
                <span class="chart-x-label">{{ item.day }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    .dashboard-page {
      padding: 32px;
      color: rgb(var(--text-primary));
    }
    .page-header {
      margin-bottom: 32px;
    }
    .page-title {
      font-size: 30px;
      font-weight: 700;
      margin: 0 0 8px 0;
      color: rgb(var(--text-primary));
    }
    .page-subtitle {
      margin: 0;
      color: rgb(var(--text-secondary));
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }
    .stat-card {
      border-radius: 16px;
      padding: 24px;
      border: 1px solid rgb(var(--border));
      background-color: rgb(var(--surface));
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.45);
    }
    .stat-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;
    }
    .stat-icon {
      padding: 12px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .stat-change {
      font-size: 14px;
      font-weight: 500;
    }
    .stat-change.positive {
      color: rgb(var(--success));
    }
    .stat-change.negative {
      color: rgb(var(--error));
    }
    .stat-label {
      font-size: 14px;
      margin: 0 0 4px 0;
      color: rgb(var(--text-secondary));
    }
    .stat-value {
      font-size: 24px;
      font-weight: 700;
      margin: 0;
      color: rgb(var(--text-primary));
    }
    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
    }
    .chart-card {
      border-radius: 16px;
      padding: 24px;
      border: 1px solid rgb(var(--border));
      background-color: rgb(var(--surface));
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.45);
    }
    .chart-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 24px;
    }
    .chart-header-icon {
      color: rgb(var(--primary));
    }
    .chart-title {
      font-size: 18px;
      font-weight: 500;
      margin: 0;
      color: rgb(var(--text-primary));
    }
    .mock-area-chart,
    .mock-bar-chart {
      position: relative;
      height: 250px;
      display: flex;
      align-items: flex-end;
      gap: 12px;
      padding: 0 8px 16px 8px;
    }
    .chart-grid-lines {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image: linear-gradient(
        to bottom,
        rgba(148, 163, 184, 0.2) 1px,
        transparent 1px
      );
      background-size: 100% 25%;
    }
    .chart-column {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 1;
    }
    .chart-bar-wrapper {
      position: relative;
      width: 100%;
    }
    .area-bar {
      width: 100%;
      border-radius: 10px 10px 0 0;
      background-color: rgba(0, 211, 255, 0.2);
      border-top: 2px solid rgb(var(--primary));
      transition: background-color 0.15s ease;
    }
    .bar {
      width: 100%;
      border-radius: 10px 10px 0 0;
      background-color: rgb(var(--primary));
      box-shadow: 0 6px 16px rgba(0, 211, 255, 0.45);
      transition: background-color 0.15s ease, box-shadow 0.15s ease;
    }
    .chart-tooltip {
      position: absolute;
      left: 50%;
      bottom: 100%;
      transform: translateX(-50%);
      margin-bottom: 8px;
      padding: 4px 8px;
      border-radius: 6px;
      background-color: rgb(var(--surface));
      border: 1px solid rgb(var(--border));
      color: rgb(var(--text-primary));
      font-size: 10px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease;
    }
    .chart-column:hover .area-bar {
      background-color: rgba(0, 211, 255, 0.3);
    }
    .chart-column:hover .bar {
      background-color: rgb(var(--primary));
      box-shadow: 0 8px 20px rgba(0, 211, 255, 0.6);
    }
    .chart-column:hover .chart-tooltip {
      opacity: 1;
    }
    .chart-x-label {
      font-size: 12px;
      color: rgb(var(--text-secondary));
    }
  `]
})
export class DashboardComponent {
  app = inject(AppService);

  TrendingUpIcon = TrendingUp;
  ActivityIcon = Activity;

  stats = [
    {
      icon: Users,
      label: 'dashboard.totalUsers',
      value: '3,850',
      change: '+12%',
      color: 'var(--primary)',
    },
    {
      icon: UserCheck,
      label: 'dashboard.activeUsers',
      value: '3,234',
      change: '+8%',
      color: 'var(--success)',
    },
    {
      icon: UserX,
      label: 'dashboard.blockedUsers',
      value: '116',
      change: '-3%',
      color: 'var(--error)',
    },
    {
      icon: ShieldCheck,
      label: 'dashboard.totalAdmins',
      value: '24',
      change: '+2',
      color: 'var(--warning)',
    },
  ];

  growthData = [
    { month: 'Jan', value: 30 },
    { month: 'Feb', value: 45 },
    { month: 'Mar', value: 55 },
    { month: 'Apr', value: 65 },
    { month: 'May', value: 75 },
    { month: 'Jun', value: 90 },
  ];

  activityData = [
    { day: 'Mon', value: 60 },
    { day: 'Tue', value: 85 },
    { day: 'Wed', value: 70 },
    { day: 'Thu', value: 95 },
    { day: 'Fri', value: 80 },
    { day: 'Sat', value: 40 },
    { day: 'Sun', value: 30 },
  ];
}
