import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {
  currentUser = signal<User | null>(null);
  editMode = signal<boolean>(false);
  successMessage = signal<string>('');

  constructor(private authService: AuthService, private router: Router) {
    this.currentUser.set(this.authService.getUser());
  }

  toggleEdit(): void {
    this.editMode.update(value => !value);
  }
}
