import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = signal<string>('');
  cargando = signal<boolean>(false);

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage.set('Por favor completa todos los campos');
      return;
    }

    this.cargando.set(true);
    this.errorMessage.set('');

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (result) => {
        if (result.success) {
          this.cargando.set(false);
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error) => {
        this.cargando.set(false);
        const errorMessage = error?.message || error?.error?.message || 'Error al iniciar sesión';
        this.errorMessage.set(errorMessage);
      }
    });
  }
}

