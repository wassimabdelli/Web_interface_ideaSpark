import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private readonly API_URL = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.API_URL}/users`);
  }

  getAllAdmins(): Observable<User[]> {
    return this.http.get<User[]>(`${this.API_URL}/admins`);
  }

  blockUser(userId: string): Observable<User> {
    return this.http.put<User>(`${this.API_URL}/users/${userId}/block`, {});
  }

  unblockUser(userId: string): Observable<User> {
    return this.http.put<User>(`${this.API_URL}/users/${userId}/unblock`, {});
  }

  deleteUser(userId: string): Observable<{message: string}> {
    return this.http.delete<{message: string}>(`${this.API_URL}/users/${userId}`);
  }
}
