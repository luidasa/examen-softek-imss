import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError } from 'rxjs';
import { User, AuthCredentials, RegisterCredentials, AuthResponse } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';
  public isAuthenticated = signal<boolean>(false);
  public currentUser = signal<User | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    this.checkStoredAuth();
  }

  private checkStoredAuth(): void {
    const storedUser = localStorage.getItem('currentUser');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      this.currentUser.set(JSON.parse(storedUser));
      this.isAuthenticated.set(true);
    }
  }

  register(credentials: RegisterCredentials): Observable<AuthResponse> {
    const { username, password, confirmPassword, fullname, email, role } = credentials;

    // Validaciones locales
    if (!email || !password || !confirmPassword || !username || !fullname || !role) {
      return new Observable(observer => {
        observer.error({ success: false, message: 'Todos los campos son requeridos' });
      });
    }

    if (password !== confirmPassword) {
      return new Observable(observer => {
        observer.error({ success: false, message: 'Las contraseñas no coinciden' });
      });
    }

    if (password.length < 6) {
      return new Observable(observer => {
        observer.error({ success: false, message: 'La contraseña debe tener al menos 6 caracteres' });
      });
    }

    const payload = {
      username,
      password,
      fullname,
      email,
      role
    };

    return this.http.post<AuthResponse>(`${this.apiUrl}/signin`, payload).pipe(
      tap((response: any) => {
        if (response.success) {
          const user: User = {
            id: response.userId || response.id,
            email: response.email,
            fullname: response.fullname,
            username: response.username,
            role: response.role
          };
          
          this.currentUser.set(user);
          this.isAuthenticated.set(true);
          localStorage.setItem('currentUser', JSON.stringify(user));
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
        }
      }),
      catchError((error) => {
        throw error;
      })
    );
  }

  login(credentials: AuthCredentials): Observable<AuthResponse> {
    const { username, password } = credentials;

    if (!username || !password) {
      return new Observable(observer => {
        observer.error({ success: false, message: 'Username y contraseña son requeridos' });
      });
    }

    const payload = {
      username,
      password
    };

    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload).pipe(
      tap((response: any) => {
        if (response.token) {
          const user: User = {
            id: response.userId || response.id,
            email: response.email,
            fullname: response.fullname,
            username: response.username,
            role: response.role
          };
          this.currentUser.set(user);
          this.isAuthenticated.set(true);
          localStorage.setItem('currentUser', JSON.stringify(user));
          if (response.token) {
            localStorage.setItem('token', response.token);
          }
        }
      }),
      catchError((error) => {
        throw error;
      })
    );
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getUser(): User | null {
    return this.currentUser();
  }

  isUserAuthenticated(): boolean {
    return this.isAuthenticated();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
