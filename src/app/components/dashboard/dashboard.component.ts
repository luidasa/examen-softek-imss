import { Component, signal } from '@angular/core';

import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  currentUser = signal<User | null>(null);

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    this.currentUser.set(this.authService.getUser());
  }
}
