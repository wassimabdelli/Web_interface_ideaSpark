import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../context/app.service';
import { 
  LucideAngularModule, 
  Filter, 
  Download 
} from 'lucide-angular';

interface Log {
  id: string;
  date: string;
  action: string;
  actor: string;
  target: string;
  status: 'success' | 'failure';
  type: 'auth' | 'userActions' | 'adminActions';
}

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="logs-page">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">
            {{ app.t('logs.title') }}
          </h1>
          <p class="page-subtitle">
            {{ app.t('logs.subtitle') }}
          </p>
        </div>
        <button
          (click)="handleExport()"
          class="btn-export"
        >
          <lucide-icon [name]="DownloadIcon" size="20"></lucide-icon>
          <span>{{ app.t('common.export') }}</span>
        </button>
      </div>

      <!-- Filters -->
      <div class="filters-container">
        <div class="filters-wrapper">
          <div class="filter-label">
            <lucide-icon [name]="FilterIcon" size="20" class="filter-icon"></lucide-icon>
            <span class="text-sm font-bold text-text-secondary">{{ app.t('common.filterBy') || 'Filtrer par' }} :</span>
          </div>
          <div class="filter-options">
            @for (option of filterOptions; track option.value) {
              <button
                (click)="setFilter(option.value)"
                class="filter-chip"
                [ngClass]="{ 'active': filter() === option.value }"
              >
                {{ app.t(option.label) }}
              </button>
            }
          </div>
        </div>
      </div>

      <!-- Logs Table -->
      <div class="table-card">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ app.t('logs.date') }}</th>
                <th>{{ app.t('logs.action') }}</th>
                <th>{{ app.t('logs.actor') }}</th>
                <th>{{ app.t('logs.target') }}</th>
                <th class="text-center">{{ app.t('logs.status') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (log of filteredLogs(); track log.id) {
                <tr>
                  <td class="text-sm font-mono text-text-secondary">{{ log.date }}</td>
                  <td>
                    <span class="action-type" [ngClass]="'type-' + log.type">
                      {{ log.action }}
                    </span>
                  </td>
                  <td class="text-sm font-medium">{{ log.actor }}</td>
                  <td class="text-sm text-text-secondary">{{ log.target }}</td>
                  <td>
                    <div class="flex justify-center">
                      <span
                        class="badge"
                        [ngClass]="{
                          'badge-success': log.status === 'success',
                          'badge-error': log.status === 'failure'
                        }"
                      >
                        {{ log.status === 'success' ? app.t('logs.success') : app.t('logs.failure') }}
                      </span>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .logs-page {
      padding: 2rem;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .page-title {
      font-size: 1.875rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .page-subtitle {
      color: var(--text-secondary);
    }

    .btn-export {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      background: var(--surface);
      color: var(--text-primary);
      border: 1px solid var(--border);
      border-radius: 0.625rem;
      font-weight: 500;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .btn-export:hover {
      background: var(--surface-secondary);
      transform: translateY(-1px);
    }

    .filters-container {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      padding: 1rem;
      margin-bottom: 1.5rem;
    }

    .filters-wrapper {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .filter-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .filter-icon {
      color: var(--text-secondary);
    }

    .filter-options {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .filter-chip {
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .filter-chip:hover {
      border-color: var(--primary);
      color: var(--primary);
    }

    .filter-chip.active {
      background: rgba(var(--primary-rgb), 0.1);
      color: var(--primary);
      border-color: var(--primary);
    }

    .table-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    .table-responsive {
      overflow-x: auto;
    }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    .data-table th {
      padding: 1rem;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-secondary);
      border-bottom: 1px solid var(--border);
      background: var(--surface-secondary);
    }

    .data-table td {
      padding: 1rem;
      font-size: 0.875rem;
      color: var(--text-primary);
      border-bottom: 1px solid var(--border);
      transition: all 0.2s ease;
    }

    .data-table tr:last-child td {
      border-bottom: none;
    }

    .data-table tr:hover td {
      background: rgba(var(--primary-rgb), 0.02);
    }

    .font-mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    }

    .action-type {
      font-weight: 500;
      padding-left: 0.5rem;
      border-left: 3px solid transparent;
    }

    .type-auth { border-left-color: var(--primary); }
    .type-userActions { border-left-color: #22c55e; }
    .type-adminActions { border-left-color: #f59e0b; }

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      display: inline-block;
    }

    .badge-success {
      background: rgba(34, 197, 94, 0.1);
      color: #22c55e;
    }

    .badge-error {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    .text-center { text-align: center; }
    .flex { display: flex; }
    .justify-center { justify-content: center; }
    .font-medium { font-weight: 500; }
  `]
})
export class LogsComponent {
  app = inject(AppService);

  FilterIcon = Filter;
  DownloadIcon = Download;

  filter = signal<string>('all');
  
  logs = signal<Log[]>([
    {
      id: '1',
      date: '2024-06-12 14:32:10',
      action: 'Login Successful',
      actor: 'john.doe@ideaspark.com',
      target: '-',
      status: 'success',
      type: 'auth',
    },
    {
      id: '2',
      date: '2024-06-12 14:28:45',
      action: 'User Created',
      actor: 'sarah.smith@ideaspark.com',
      target: 'alice.martin@example.com',
      status: 'success',
      type: 'userActions',
    },
    {
      id: '3',
      date: '2024-06-12 14:15:20',
      action: 'User Blocked',
      actor: 'john.doe@ideaspark.com',
      target: 'claire.b@example.com',
      status: 'success',
      type: 'userActions',
    },
    {
      id: '4',
      date: '2024-06-12 14:05:33',
      action: 'Login Failed',
      actor: 'unknown@example.com',
      target: '-',
      status: 'failure',
      type: 'auth',
    },
    {
      id: '5',
      date: '2024-06-12 13:52:18',
      action: 'Admin Created',
      actor: 'john.doe@ideaspark.com',
      target: 'emily.davis@ideaspark.com',
      status: 'success',
      type: 'adminActions',
    },
    {
      id: '6',
      date: '2024-06-12 13:40:55',
      action: 'User Updated',
      actor: 'sarah.smith@ideaspark.com',
      target: 'bob.dupont@example.com',
      status: 'success',
      type: 'userActions',
    },
    {
      id: '7',
      date: '2024-06-12 13:25:12',
      action: 'Login Successful',
      actor: 'emily.davis@ideaspark.com',
      target: '-',
      status: 'success',
      type: 'auth',
    },
    {
      id: '8',
      date: '2024-06-12 13:10:08',
      action: 'Admin Role Updated',
      actor: 'john.doe@ideaspark.com',
      target: 'michael.j@ideaspark.com',
      status: 'success',
      type: 'adminActions',
    },
  ]);

  filterOptions = [
    { value: 'all', label: 'logs.all' },
    { value: 'auth', label: 'logs.auth' },
    { value: 'userActions', label: 'logs.userActions' },
    { value: 'adminActions', label: 'logs.adminActions' },
  ];

  filteredLogs = computed(() => {
    const currentFilter = this.filter();
    if (currentFilter === 'all') return this.logs();
    return this.logs().filter(log => log.type === currentFilter);
  });

  setFilter(value: string) {
    this.filter.set(value);
  }

  handleExport() {
    console.log('Exporting logs...');
    // Mock export functionality
  }
}
