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
  Ban, 
  CheckCircle, 
  Trash2,
  Loader2 
} from 'lucide-angular';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="users-page">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">
            {{ app.t('users.title') }}
          </h1>
          <p class="page-subtitle">
            {{ app.t('users.subtitle') }}
          </p>
        </div>
        <button class="btn-create">
          <lucide-icon [name]="PlusIcon" size="20"></lucide-icon>
          <span>{{ app.t('users.createUser') }}</span>
        </button>
      </div>

      <!-- Search and Filters -->
      <div class="search-container">
        <div class="search-wrapper">
          <lucide-icon [name]="SearchIcon" size="20" class="search-icon"></lucide-icon>
          <input
            type="text"
            [placeholder]="app.t('users.search')"
            [value]="searchQuery()"
            (input)="onSearch($event)"
            class="search-input"
          />
        </div>
      </div>

      <!-- Users Table -->
      <div class="table-card">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ app.t('users.name') }}</th>
                <th>{{ app.t('users.email') }}</th>
                <th>{{ app.t('users.phone') }}</th>
                <th>{{ app.t('users.status') }}</th>
                <th>{{ app.t('users.createdAt') }}</th>
                <th class="text-center">{{ app.t('users.actions') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (user of filteredUsers(); track user.id) {
                <tr>
                  <td class="font-medium text-primary-color">{{ user.name }}</td>
                  <td>{{ user.email }}</td>
                  <td>{{ user.phone }}</td>
                  <td>
                    <span
                      class="badge"
                      [ngClass]="{
                        'badge-success': user.status === 'active',
                        'badge-error': user.status === 'blocked'
                      }"
                    >
                      {{ user.status === 'active' ? app.t('users.active') : app.t('users.blocked') }}
                    </span>
                  </td>
                  <td>{{ user.createdAt | date:'mediumDate' }}</td>
                  <td>
                    <div class="actions-cell">
                      <button 
                        class="action-btn edit" 
                        [title]="app.t('users.edit')"
                      >
                        <lucide-icon [name]="EditIcon" size="18"></lucide-icon>
                      </button>
                      <button 
                        (click)="toggleStatus(user.id)"
                        class="action-btn toggle" 
                        [ngClass]="user.status === 'active' ? 'text-error' : 'text-success'"
                        [title]="user.status === 'active' ? app.t('users.block') : app.t('users.unblock')"
                      >
                        <lucide-icon [name]="user.status === 'active' ? BanIcon : CheckIcon" size="18"></lucide-icon>
                      </button>
                      <button 
                        (click)="deleteUser(user.id)"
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
    .users-page {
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
      transition: all 0.2s ease;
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

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-success {
      background: rgba(34, 197, 94, 0.1);
      color: #22c55e;
    }

    .badge-error {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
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

    .action-btn.toggle.text-error { color: #ef4444; }
    .action-btn.toggle.text-success { color: #22c55e; }
    .action-btn.toggle:hover { background: var(--surface-secondary); }

    .action-btn.delete { color: #ef4444; }
    .action-btn.delete:hover { background: rgba(239, 68, 68, 0.1); }

    .text-center { text-align: center; }
    .font-medium { font-weight: 500; }
  `]
})
export class UsersComponent {
  app = inject(AppService);
  private usersService = inject(UsersService);

  PlusIcon = Plus;
  SearchIcon = Search;
  EditIcon = Edit2;
  BanIcon = Ban;
  CheckIcon = CheckCircle;
  TrashIcon = Trash2;
  LoaderIcon = Loader2;

  searchQuery = signal('');
  isLoading = signal(false);

  users = signal<User[]>([]);

  filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.users().filter(u => 
      (u.name && u.name.toLowerCase().includes(query)) || 
      u.email.toLowerCase().includes(query)
    );
  });

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.usersService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.isLoading.set(false);
      }
    });
  }

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  toggleStatus(id: string) {
    const user = this.users().find(u => u.id === id);
    if (!user) return;

    const action = user.status === 'active' ? 'block' : 'unblock';
    const serviceCall = action === 'block' 
      ? this.usersService.blockUser(id)
      : this.usersService.unblockUser(id);

    serviceCall.subscribe({
      next: (updatedUser) => {
        this.users.update(users => 
          users.map(u => u.id === id ? updatedUser : u)
        );
      },
      error: (error) => {
        console.error(`Error ${action}ing user:`, error);
      }
    });
  }

  deleteUser(id: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.usersService.deleteUser(id).subscribe({
        next: (response) => {
          console.log('User deleted successfully:', response);
          // Remove user from local array
          this.users.update(users => users.filter(u => u.id !== id));
        },
        error: (error) => {
          console.error('Error deleting user:', error);
        }
      });
    }
  }
}
