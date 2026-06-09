import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css'
})
export class SigninComponent {
  nombre = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  cargando = signal<boolean>(false);

  constructor(private authService: AuthService, private router: Router) {}

  onRegister(): void {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (!this.nombre || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage.set('Por favor completa todos los campos');
      return;
    }

    this.cargando.set(true);

    this.authService.register({
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword
    }).subscribe({
      next: (result) => {
        if (result.success) {
          this.successMessage.set('¡Registro exitoso! Redirigiendo a inicio de sesión...');
          this.errorMessage.set('');
          
          // Limpiar formulario
          this.nombre = '';
          this.email = '';
          this.password = '';
          this.confirmPassword = '';
          this.cargando.set(false);

          // Redirigir después de 2 segundos
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        }
      },
      error: (error) => {
        this.cargando.set(false);
        const errorMessage = error?.message || error?.error?.message || 'Error al registrarse';
        this.errorMessage.set(errorMessage);
        this.successMessage.set('');
      }
    });
  }
}

