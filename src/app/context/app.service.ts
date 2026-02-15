import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'fr';

@Injectable({
  providedIn: 'root'
})
export class AppService {
  theme = signal<Theme>(this.getInitialTheme());
  language = signal<Language>(this.getInitialLanguage());
  
  private translations: Record<Language, Record<string, string>> = {
    en: {
      'auth.login': 'Login',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.forgotPassword': 'Forgot password?',
      'auth.signIn': 'Sign In',
      'auth.adminLogin': 'Admin Login',
      'auth.welcome': 'Welcome back',
      'auth.rememberMe': 'Remember me',
      'nav.dashboard': 'Dashboard',
      'nav.users': 'Users',
      'nav.admins': 'Admins',
      'nav.logs': 'Logs',
      'nav.logout': 'Logout',
      'dashboard.overview': 'Overview',
      'dashboard.totalUsers': 'Total Users',
      'dashboard.activeUsers': 'Active Users',
      'dashboard.blockedUsers': 'Blocked Users',
      'dashboard.totalAdmins': 'Total Admins',
      'dashboard.userGrowth': 'User Growth',
      'dashboard.activityTrend': 'Activity Trend',
      'users.title': 'Users Management',
      'users.subtitle': 'Manage all platform users',
      'users.createUser': 'Create User',
      'users.editUser': 'Edit User',
      'users.name': 'Name',
      'users.email': 'Email',
      'users.status': 'Status',
      'users.createdAt': 'Created At',
      'users.actions': 'Actions',
      'users.active': 'Active',
      'users.blocked': 'Blocked',
      'users.block': 'Block',
      'users.unblock': 'Unblock',
      'users.edit': 'Edit',
      'users.delete': 'Delete',
      'users.search': 'Search users...',
      'users.phone': 'Phone',
      'users.save': 'Save',
      'users.cancel': 'Cancel',
      'admins.title': 'Admins Management',
      'admins.subtitle': 'Manage platform administrators',
      'admins.createAdmin': 'Create Admin',
      'admins.editAdmin': 'Edit Admin',
      'admins.role': 'Role',
      'admins.admin': 'Admin',
      'admins.superAdmin': 'Super Admin',
      'admins.search': 'Search admins...',
      'logs.title': 'System Logs',
      'logs.subtitle': 'View all system activity and authentication logs',
      'logs.date': 'Date',
      'logs.action': 'Action',
      'logs.actor': 'Actor',
      'logs.target': 'Target',
      'logs.status': 'Status',
      'logs.success': 'Success',
      'logs.failure': 'Failure',
      'logs.filter': 'Filter',
      'logs.all': 'All',
      'logs.auth': 'Authentication',
      'logs.userActions': 'User Actions',
      'logs.adminActions': 'Admin Actions',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.export': 'Export',
      'common.settings': 'Settings'
    },
    fr: {
      'auth.login': 'Connexion',
      'auth.email': 'Email',
      'auth.password': 'Mot de passe',
      'auth.forgotPassword': 'Mot de passe oublié?',
      'auth.signIn': 'Se connecter',
      'auth.adminLogin': 'Connexion Admin',
      'auth.welcome': 'Bon retour',
      'auth.rememberMe': 'Se souvenir de moi',
      'nav.dashboard': 'Tableau de bord',
      'nav.users': 'Utilisateurs',
      'nav.admins': 'Administrateurs',
      'nav.logs': 'Journaux',
      'nav.logout': 'Déconnexion',
      'dashboard.overview': 'Aperçu',
      'dashboard.totalUsers': 'Total Utilisateurs',
      'dashboard.activeUsers': 'Utilisateurs Actifs',
      'dashboard.blockedUsers': 'Utilisateurs Bloqués',
      'dashboard.totalAdmins': 'Total Administrateurs',
      'dashboard.userGrowth': 'Croissance Utilisateurs',
      'dashboard.activityTrend': 'Tendance Activité',
      'users.title': 'Gestion des Utilisateurs',
      'users.subtitle': 'Gérer tous les utilisateurs de la plateforme',
      'users.createUser': 'Créer un Utilisateur',
      'users.editUser': 'Modifier Utilisateur',
      'users.name': 'Nom',
      'users.email': 'Email',
      'users.status': 'Statut',
      'users.createdAt': 'Créé le',
      'users.actions': 'Actions',
      'users.active': 'Actif',
      'users.blocked': 'Bloqué',
      'users.block': 'Bloquer',
      'users.unblock': 'Débloquer',
      'users.edit': 'Modifier',
      'users.delete': 'Supprimer',
      'users.search': 'Rechercher des utilisateurs...',
      'users.phone': 'Téléphone',
      'users.save': 'Enregistrer',
      'users.cancel': 'Annuler',
      'admins.title': 'Gestion des Administrateurs',
      'admins.subtitle': 'Gérer les administrateurs de la plateforme',
      'admins.createAdmin': 'Créer un Administrateur',
      'admins.editAdmin': 'Modifier Administrateur',
      'admins.role': 'Rôle',
      'admins.admin': 'Administrateur',
      'admins.superAdmin': 'Super Admin',
      'admins.search': 'Rechercher des administrateurs...',
      'logs.title': 'Journaux Système',
      'logs.subtitle': 'Voir toutes les activités système et d’authentification',
      'logs.date': 'Date',
      'logs.action': 'Action',
      'logs.actor': 'Acteur',
      'logs.target': 'Cible',
      'logs.status': 'Statut',
      'logs.success': 'Succès',
      'logs.failure': 'Échec',
      'logs.filter': 'Filtrer',
      'logs.all': 'Tous',
      'logs.auth': 'Authentification',
      'logs.userActions': 'Actions Utilisateurs',
      'logs.adminActions': 'Actions Administrateurs',
      'common.save': 'Enregistrer',
      'common.cancel': 'Annuler',
      'common.delete': 'Supprimer',
      'common.edit': 'Modifier',
      'common.view': 'Voir',
      'common.search': 'Rechercher',
      'common.filter': 'Filtrer',
      'common.export': 'Exporter',
      'common.settings': 'Paramètres'
    }
  };

  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('theme', currentTheme);
    });

    effect(() => {
      const currentLanguage = this.language();
      localStorage.setItem('language', currentLanguage);
    });
  }

  toggleTheme() {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
  }

  toggleLanguage() {
    this.language.update(l => l === 'en' ? 'fr' : 'en');
  }

  t(key: string): string {
    const lang = this.language();
    return this.translations[lang]?.[key] || key;
  }

  private getInitialTheme(): Theme {
    const saved = localStorage.getItem('theme') as Theme;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private getInitialLanguage(): Language {
    const saved = localStorage.getItem('language') as Language;
    if (saved === 'en' || saved === 'fr') return saved;
    return 'en';
  }
}
