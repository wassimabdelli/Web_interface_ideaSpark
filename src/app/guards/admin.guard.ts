import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    console.log('AdminGuard - Checking admin access...');
    
    if (!this.authService.isAuthenticated()) {
      console.log('AdminGuard - User not authenticated, redirecting to login');
      this.router.navigate(['/login']);
      return false;
    }

    if (!this.authService.isAdmin()) {
      console.log('AdminGuard - User is not admin, redirecting to login');
      this.router.navigate(['/login']);
      return false;
    }

    console.log('AdminGuard - User is admin, allowing access');
    return true;
  }
}
