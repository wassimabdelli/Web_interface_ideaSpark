import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppService } from '../context/app.service';
import { UsersService } from '../services/users.service';
import { User } from '../models/auth.models';
import { 
  LucideAngularModule, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Shield,
  Loader2 
} from 'lucide-angular';

@Component({
  selector: 'app-admins',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="admins-page">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">
            {{ app.t('admins.title') }}
          </h1>
          <p class="page-subtitle">
            {{ app.t('admins.subtitle') }}
          </p>
        </div>
        <button class="btn-create">
          <lucide-icon [name]="PlusIcon" size="20"></lucide-icon>
          <span>{{ app.t('admins.createAdmin') }}</span>
        </button>
      </div>

      <!-- Search -->
      <div class="search-container">
        <div class="search-wrapper">
          <lucide-icon [name]="SearchIcon" size="20" class="search-icon"></lucide-icon>
          <input
            type="text"
            [placeholder]="app.t('admins.search')"
            [value]="searchQuery()"
            (input)="onSearch($event)"
            class="search-input"
          />
        </div>
      </div>

      <!-- Admins Table -->
      <div class="table-card">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ app.t('users.name') }}</th>
                <th>{{ app.t('users.email') }}</th>
                <th>{{ app.t('admins.role') }}</th>
                <th>{{ app.t('users.createdAt') }}</th>
                <th class="text-center">{{ app.t('users.actions') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (admin of filteredAdmins(); track admin.id) {
                <tr>
                  <td class="font-medium text-primary-color">{{ admin.name }}</td>
                  <td>{{ admin.email }}</td>
                  <td>
                    <span
                      class="role-badge"
                      [ngClass]="{
                        'badge-super': admin.role === 'ADMIN',
                        'badge-admin': admin.role === 'ADMIN'
                      }"
                    >
                      <lucide-icon [name]="ShieldIcon" size="14"></lucide-icon>
                      {{ app.t('admins.admin') }}
                    </span>
                  </td>
                  <td>{{ admin.createdAt | date:'mediumDate' }}</td>
                  <td>
                    <div class="actions-cell">
                      <button 
                        class="action-btn edit" 
                        [title]="app.t('users.edit')"
                      >
                        <lucide-icon [name]="EditIcon" size="18"></lucide-icon>
                      </button>
                      <button 
                        (click)="deleteAdmin(admin.id)"
                        class="action-btn delete" 
                        [title]="app.t('users.delete')"
                      >
                        <lucide-icon [name]="TrashIcon" size="18"></lucide-icon>
                      </button>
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
    .admins-page {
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

    .btn-create {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.625rem 1.25rem;
      background: var(--primary);
      color: white;
      border-radius: 0.625rem;
      font-weight: 500;
      transition: all 0.2s ease;
      border: none;
      cursor: pointer;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    .btn-create:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .search-container {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      padding: 1rem;
      margin-bottom: 1.5rem;
    }

    .search-wrapper {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .search-icon {
      color: var(--text-secondary);
    }

    .search-input {
      flex: 1;
      border: none;
      background: transparent;
      outline: none;
      color: var(--text-primary);
      font-size: 0.875rem;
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

    .text-primary-color {
      color: var(--primary);
    }

    .role-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-super {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .badge-admin {
      background: rgba(var(--primary-rgb), 0.1);
      color: var(--primary);
    }

    .actions-cell {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
    }

    .action-btn {
      padding: 0.5rem;
      border-radius: 0.5rem;
      border: none;
      background: transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .action-btn.edit { color: var(--primary); }
    .action-btn.edit:hover { background: rgba(var(--primary-rgb), 0.1); }

    .action-btn.delete { color: #ef4444; }
    .action-btn.delete:hover { background: rgba(239, 68, 68, 0.1); }

    .text-center { text-align: center; }
    .font-medium { font-weight: 500; }
  `]
})
export class AdminsComponent {
  app = inject(AppService);
  private usersService = inject(UsersService);

  PlusIcon = Plus;
  SearchIcon = Search;
  EditIcon = Edit2;
  TrashIcon = Trash2;
  ShieldIcon = Shield;
  LoaderIcon = Loader2;

  searchQuery = signal('');
  isLoading = signal(false);

  admins = signal<User[]>([]);

  filteredAdmins = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.admins().filter(a => 
      (a.name && a.name.toLowerCase().includes(query)) || 
      a.email.toLowerCase().includes(query)
    );
  });

  ngOnInit() {
    this.loadAdmins();
  }

  loadAdmins() {
    this.isLoading.set(true);
    this.usersService.getAllAdmins().subscribe({
      next: (admins) => {
        this.admins.set(admins);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading admins:', error);
        this.isLoading.set(false);
      }
    });
  }

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  deleteAdmin(id: string) {
    if (confirm('Are you sure you want to delete this admin?')) {
      this.usersService.deleteUser(id).subscribe({
        next: (response) => {
          console.log('Admin deleted successfully:', response);
          // Remove admin from local array
          this.admins.update(admins => admins.filter(a => a.id !== id));
        },
        error: (error) => {
          console.error('Error deleting admin:', error);
        }
      });
    }
  }
}
