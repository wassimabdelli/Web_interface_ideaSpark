import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

import { LoginRequest, LoginResponse, User, AuthError } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:3000'; // URL du backend Nest.js
  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_KEY = 'current_user';

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = this.getToken();
    const user = this.getUser();
    
    if (token && user) {
      this.currentUserSubject.next(user);
      this.isLoggedInSubject.next(true);
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/auth/login-admin`, credentials).pipe(
      tap(response => {
        console.log('Auth Service - Login response:', response);
        this.setToken(response.access_token);
        this.setUser(response.user);
        this.currentUserSubject.next(response.user);
        this.isLoggedInSubject.next(true);
        console.log('Auth Service - Token stored:', this.getToken());
        console.log('Auth Service - User stored:', this.getUser());
      }),
      catchError(this.handleError)
    );
  }

  logout(): void {
    this.removeToken();
    this.removeUser();
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    const token = localStorage.getItem(this.TOKEN_KEY);
    console.log('Auth Service - TOKEN_KEY:', this.TOKEN_KEY);
    console.log('Auth Service - localStorage content:', {
      access_token: localStorage.getItem('access_token'),
      token_key_value: token
    });
    return token;
  }

  getUser(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    const user = userStr ? JSON.parse(userStr) : null;
    console.log('Auth Service - Getting user:', user);
    return user;
  }

  isAuthenticated(): boolean {
    return this.isLoggedInSubject.value && !!this.getToken();
  }

  hasRole(role: 'ADMIN' | 'USER'): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.role === role : false;
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  private setToken(token: string): void {
    console.log('Auth Service - Setting token:', token);
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  private setUser(user: User): void {
    console.log('Auth Service - Setting user:', user);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  private removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  private removeUser(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let authError: AuthError = {
      message: 'Une erreur est survenue lors de la connexion'
    };

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      authError.message = error.error.message;
    } else {
      // Erreur côté serveur
      authError = {
        message: error.error?.message || 'Identifiants incorrects',
        statusCode: error.status
      };
    }

    return throwError(() => authError);
  }
}
