import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthResponse } from '../models/site.models';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private readonly djangoUrl = environment.djangoUrl;
  private router = inject(Router);
  isAuthenticated = signal<boolean>(!!localStorage.getItem("jwt_token"));
  currentUsername = signal<string | null>(this.getUsername());
  roleCurrentUser = signal<string | null>(this.getUserRole());
  
  login(username: string, password: string){
    return this.http.post<AuthResponse>(`${this.djangoUrl}/login/`, {username, password});
  }

  saveSession(response: AuthResponse):void{
    localStorage.setItem('jwt_token', response.token);
    localStorage.setItem('user_role', response.user.role);
    this.isAuthenticated.set(true);
    this.currentUsername.set(response.user.username);
    this.router.navigate(['/dashboard']);
  }

  logout():void{
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_role');
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  getToken():string | null {
    return localStorage.getItem('jwt_token');
  }

  private getUsername(): string | null{
    const token = this.getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.username;
    } catch(err){
      return null;
    }
  }

  private getUserRole(): string | null{
    const token = this.getToken();
    if(!token) return null;
    try {
      const payload = JSON.parse(atob(token?.split('.')[1]));
      return payload.role;
    } catch(err){
      return null;
    }
  }
  
}
