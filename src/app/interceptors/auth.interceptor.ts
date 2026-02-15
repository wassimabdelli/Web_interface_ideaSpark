import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../core/services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this.authService.getToken();
    
    // Debug logs
    console.log('Interceptor - Request URL:', request.url);
    console.log('Interceptor - Token exists:', !!token);
    console.log('Interceptor - Is API request:', this.isApiRequest(request));
    
    // Ajouter le token aux requêtes API
    if (token && this.isApiRequest(request)) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log('Interceptor - Token added to request');
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Interceptor - HTTP Error:', error);
        if (error.status === 401) {
          // Token expiré ou invalide
          console.log('Interceptor - 401 Error, logging out...');
          this.authService.logout();
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      })
    );
  }

  private isApiRequest(request: HttpRequest<unknown>): boolean {
    // Vérifier si la requête est pour notre API backend
    const url = request.url;
    console.log('Interceptor - Checking URL:', url);
    
    // Toutes les requêtes vers localhost:3000 sont des requêtes API
    if (url.includes('localhost:3000')) {
      return true;
    }
    
    // Ou les requêtes qui commencent par /users/ ou /auth/
    if (url.includes('/users/') || url.includes('/auth/')) {
      return true;
    }
    
    // Ou les requêtes relatives (sans http complet)
    if (!url.startsWith('http')) {
      return true;
    }
    
    return false;
  }
}
