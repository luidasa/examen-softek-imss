import { Component, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = signal<string>('');
  cargando = signal<boolean>(false);

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onLogin(): void {

    if (!this.username || !this.password) {
      this.errorMessage.set('Por favor completa todos los campos');
      return;
    }

    this.cargando.set(true);
    this.errorMessage.set('');

    this.authService
      .login({
        username: this.username,
        password: this.password,
      })
      .subscribe({
        next: (result) => {
          console.log('Login exitoso:', result);
          if (result.token) {
            this.cargando.set(false);
            this.router.navigate(['/dashboard']);
          }
        },
        error: (error) => {
          this.cargando.set(false);
          console.error('Error al iniciar sesión:', error);
          const errorMessage = error?.message || error?.error?.message || 'Error al iniciar sesión';
          this.errorMessage.set(errorMessage);
        },
      });
  }
}
