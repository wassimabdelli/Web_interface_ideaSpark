import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppService } from '../context/app.service';
import { AuthService, LoginRequest } from '../core/services/auth.service';
import { LucideAngularModule, Mail, Lock, Sun, Moon, Globe } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="login-page">
      <div class="login-overlay"></div>
      <div class="login-topbar">
        <button
          type="button"
          class="icon-button"
          (click)="app.toggleTheme()"
          [title]="app.language() === 'fr' ? 'Changer le thème' : 'Toggle theme'"
        >
          <lucide-icon [name]="app.theme() === 'light' ? MoonIcon : SunIcon" size="18"></lucide-icon>
        </button>
        <button
          type="button"
          class="icon-button"
          (click)="app.toggleLanguage()"
          [title]="app.language() === 'fr' ? 'Changer la langue' : 'Toggle language'"
        >
          <lucide-icon [name]="GlobeIcon" size="18"></lucide-icon>
          <span class="icon-button-text">{{ app.language() === 'en' ? 'FR' : 'EN' }}</span>
        </button>
      </div>
      <div class="login-card">
        <div class="login-header">
          <div class="brand">
            <div class="brand-mark"></div>
            <div class="brand-text">
              <div class="brand-title">IdeaSpark</div>
              <div class="brand-subtitle">Admin</div>
            </div>
          </div>
          <h1 class="login-title">
            {{ app.t('auth.adminLogin') }}
          </h1>
          <p class="login-subtitle">
            {{ app.t('auth.welcome') }}
          </p>
        </div>

        <div class="login-form">
          @if (errorMessage) {
            <div class="error-message">
              {{ errorMessage }}
            </div>
          }

          <div class="field">
            <div class="field-icon">
              <lucide-icon [name]="MailIcon" size="18"></lucide-icon>
            </div>
            <input
              #email
              type="email"
              class="field-input"
              [placeholder]="app.t('auth.email')"
              autocomplete="email"
            />
          </div>

          <div class="field">
            <div class="field-icon">
              <lucide-icon [name]="LockIcon" size="18"></lucide-icon>
            </div>
            <input
              #password
              type="password"
              class="field-input"
              [placeholder]="app.t('auth.password')"
              autocomplete="current-password"
            />
          </div>

          <div class="login-meta">
            <label class="remember">
              <input #remember type="checkbox" />
              <span>{{ app.t('auth.rememberMe') }}</span>
            </label>
            <button type="button" class="forgot-button">
              {{ app.t('auth.forgotPassword') }}
            </button>
          </div>

          <button
            type="button"
            class="login-button"
            (click)="onLogin(email.value, password.value, remember.checked)"
            [disabled]="isLoading"
          >
            @if (isLoading) {
              <span class="loading-spinner"></span>
            }
            {{ isLoading ? (app.language() === 'fr' ? 'Connexion...' : 'Signing in...') : app.t('auth.signIn') }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }

    .login-page {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(ellipse at top left, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
        radial-gradient(ellipse at bottom right, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.08) 0%, transparent 40%),
        linear-gradient(135deg, rgba(var(--background), 1) 0%, rgba(var(--background), 0.98) 100%);
      overflow: hidden;
    }

    .login-page::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: 
        conic-gradient(from 0deg at 50% 50%, 
          transparent 0deg, 
          rgba(var(--primary), 0.03) 60deg, 
          transparent 120deg,
          rgba(var(--warning), 0.02) 180deg,
          transparent 240deg,
          rgba(var(--primary), 0.03) 300deg,
          transparent 360deg);
      animation: rotate 60s linear infinite;
      pointer-events: none;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .login-overlay {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 30% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 40%),
        radial-gradient(circle at 70% 80%, rgba(236, 72, 153, 0.06) 0%, transparent 40%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(0, 0, 0, 0.05) 100%);
      pointer-events: none;
    }

    .login-topbar {
      position: absolute;
      top: 24px;
      right: 24px;
      display: flex;
      gap: 12px;
      z-index: 10;
    }

    .icon-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border-radius: 16px;
      border: 1px solid rgba(var(--border), 0.3);
      background: rgba(var(--surface), 0.8);
      color: rgb(var(--text-primary));
      cursor: pointer;
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      box-shadow: 
        0 8px 32px rgba(0, 0, 0, 0.08),
        0 2px 8px rgba(0, 0, 0, 0.04),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }

    .icon-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .icon-button:hover::before {
      opacity: 1;
    }

    .icon-button:hover {
      transform: translateY(-2px) scale(1.02);
      border-color: rgba(var(--primary), 0.4);
      background: rgba(var(--surface), 0.95);
      box-shadow: 
        0 12px 40px rgba(0, 0, 0, 0.12),
        0 4px 12px rgba(0, 0, 0, 0.08),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    }

    .icon-button:active {
      transform: translateY(0) scale(0.98);
    }

    .icon-button-text {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .login-card {
      position: relative;
      width: 440px;
      padding: 48px 40px 36px;
      border-radius: 32px;
      background:
        linear-gradient(
          145deg,
          rgba(var(--surface), 0.85),
          rgba(var(--surface-secondary), 0.75)
        );
      box-shadow:
        0 40px 120px rgba(0, 0, 0, 0.15),
        0 20px 60px rgba(0, 0, 0, 0.1),
        0 0 0 1px rgba(var(--border), 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(30px) saturate(180%);
      -webkit-backdrop-filter: blur(30px) saturate(180%);
      color: rgb(var(--text-primary));
      display: flex;
      flex-direction: column;
      gap: 24px;
      z-index: 5;
      transition: transform 0.3s ease;
    }

    .login-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: 32px;
      padding: 1px;
      background: linear-gradient(135deg, 
        rgba(var(--primary), 0.3) 0%, 
        transparent 30%, 
        transparent 70%, 
        rgba(var(--primary), 0.3) 100%);
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: xor;
      -webkit-mask-composite: xor;
      pointer-events: none;
    }

    .login-header {
      text-align: center;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 20px;
      justify-content: center;
    }

    .brand-mark {
      width: 48px;
      height: 48px;
      border-radius: 16px;
      background: linear-gradient(135deg, 
        rgba(var(--primary), 1) 0%, 
        rgba(var(--primary-hover), 1) 50%,
        rgba(var(--primary), 0.8) 100%);
      box-shadow: 
        0 12px 40px rgba(var(--primary), 0.3),
        0 4px 12px rgba(var(--primary), 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
    }

    .brand-mark::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(45deg, 
        transparent 30%, 
        rgba(255, 255, 255, 0.1) 50%, 
        transparent 70%);
      animation: shimmer 3s ease-in-out infinite;
    }

    @keyframes shimmer {
      0%, 100% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
      50% { transform: translateX(100%) translateY(100%) rotate(45deg); }
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1.1;
    }

    .brand-title {
      font-weight: 900;
      letter-spacing: -0.02em;
      color: rgb(var(--text-primary));
      font-size: 1.3rem;
      background: linear-gradient(135deg, 
        rgb(var(--text-primary)) 0%, 
        rgba(var(--primary), 0.8) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-subtitle {
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgb(var(--text-secondary));
      margin-top: 2px;
    }

    .login-title {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 900;
      letter-spacing: -0.01em;
      color: rgb(var(--text-primary));
      line-height: 1.2;
    }

    .login-subtitle {
      margin-top: 12px;
      font-size: 0.9rem;
      color: rgb(var(--text-secondary));
      line-height: 1.4;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .error-message {
      padding: 12px 16px;
      border-radius: 12px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      color: rgb(239, 68, 68);
      font-size: 0.875rem;
      font-weight: 500;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .field {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 20px;
      border-radius: 16px;
      border: 1px solid rgba(var(--border), 0.3);
      background: rgba(var(--surface), 0.4);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }

    .field::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, 
        rgba(var(--primary), 0.05) 0%, 
        transparent 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .field:focus-within {
      border-color: rgba(var(--primary), 0.5);
      background: rgba(var(--surface), 0.6);
      transform: translateY(-1px);
      box-shadow: 
        0 8px 32px rgba(var(--primary), 0.1),
        0 2px 8px rgba(0, 0, 0, 0.04);
    }

    .field:focus-within::before {
      opacity: 1;
    }

    .field-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgb(var(--text-secondary));
      transition: all 0.3s ease;
      z-index: 1;
    }

    .field:focus-within .field-icon {
      color: rgb(var(--primary));
      transform: scale(1.1);
    }

    .field-input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      color: rgb(var(--text-primary));
      font-size: 0.95rem;
      padding: 0;
      z-index: 1;
    }

    .field-input::placeholder {
      color: rgb(var(--text-secondary));
      transition: opacity 0.3s ease;
    }

    .field:focus-within .field-input::placeholder {
      opacity: 0.7;
    }

    .login-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.8rem;
      color: rgb(var(--text-secondary));
      margin-top: 8px;
    }

    .remember {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: color 0.3s ease;
    }

    .remember:hover {
      color: rgb(var(--text-primary));
    }

    .remember input {
      width: 16px;
      height: 16px;
      accent-color: rgb(var(--primary));
      cursor: pointer;
    }

    .forgot-button {
      border: none;
      background: transparent;
      color: rgb(var(--primary));
      cursor: pointer;
      font-size: 0.8rem;
      padding: 0;
      font-weight: 600;
      transition: all 0.3s ease;
      position: relative;
    }

    .forgot-button::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      right: 0;
      height: 1px;
      background: rgb(var(--primary));
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .forgot-button:hover::after {
      transform: scaleX(1);
    }

    .login-button {
      margin-top: 16px;
      width: 100%;
      padding: 16px 24px;
      border-radius: 16px;
      border: none;
      cursor: pointer;
      font-size: 0.95rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #ffffff;
      background: linear-gradient(135deg, 
        rgba(var(--primary), 1) 0%, 
        rgba(var(--primary-hover), 1) 100%);
      box-shadow: 
        0 20px 60px rgba(var(--primary), 0.25),
        0 8px 24px rgba(0, 0, 0, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .login-button:disabled {
      opacity: 0.7;
      cursor: not-allowed;
      transform: none;
    }

    .login-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, 
        transparent 0%, 
        rgba(255, 255, 255, 0.2) 50%, 
        transparent 100%);
      transition: left 0.6s ease;
    }

    .login-button:hover:not(:disabled)::before {
      left: 100%;
    }

    .login-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 
        0 24px 80px rgba(var(--primary), 0.3),
        0 12px 32px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }

    .login-button:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: 
        0 12px 40px rgba(var(--primary), 0.2),
        0 6px 16px rgba(0, 0, 0, 0.1),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    }

    .loading-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top: 2px solid #ffffff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @media (max-width: 480px) {
      .login-card {
        width: calc(100% - 32px);
        margin: 0 16px;
        padding: 36px 28px 28px;
      }

      .login-topbar {
        top: 16px;
        right: 16px;
        gap: 8px;
      }

      .icon-button {
        padding: 8px 12px;
      }

      .brand {
        gap: 12px;
        margin-bottom: 16px;
      }

      .brand-mark {
        width: 40px;
        height: 40px;
      }

      .brand-title {
        font-size: 1.1rem;
      }

      .login-title {
        font-size: 1.3rem;
      }

      .field {
        padding: 14px 16px;
        gap: 14px;
      }

      .login-button {
        padding: 14px 20px;
      }
    }
  `]
})
export class LoginComponent {
  app = inject(AppService);
  private router = inject(Router);
  private authService = inject(AuthService);

  MailIcon = Mail;
  LockIcon = Lock;
  SunIcon = Sun;
  MoonIcon = Moon;
  GlobeIcon = Globe;

  isLoading = false;
  errorMessage = '';

  constructor() {
    // Rediriger si déjà connecté
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }

    // Pré-remplir l'email si "remember me" a été coché
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setTimeout(() => {
        const emailInput = document.querySelector('input[type="email"]') as HTMLInputElement;
        if (emailInput) {
          emailInput.value = rememberedEmail;
        }
      });
    }
  }

  onLogin(email: string, password: string, remember: boolean) {
    if (!email || !password) {
      this.errorMessage = this.app.language() === 'fr' 
        ? 'Veuillez remplir tous les champs' 
        : 'Please fill in all fields';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;

    const loginRequest: LoginRequest = {
      email: email.trim(),
      password
    };

    // Utiliser loginAdmin car cette interface est pour les admins
    this.authService.loginAdmin(loginRequest).subscribe({
      next: (response) => {
        if (remember) {
          localStorage.setItem('rememberedEmail', email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }
        
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error;
        
        // Auto-clear error after 5 seconds
        setTimeout(() => {
          this.errorMessage = '';
        }, 5000);
      }
    });
  }
}
