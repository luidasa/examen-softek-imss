import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SigninComponent } from './components/signin/signin.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ActivosComponent } from './components/activos/activos.component';
import { ActivoFormComponent } from './components/activo-form/activo-form.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { IsAuthenticatedGuard } from './guards/is-authenticated.guard';
import { UnAuthenticatedGuard } from './guards/un-authenticated.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, canActivate: [UnAuthenticatedGuard] },
  { path: 'signin', component: SigninComponent, canActivate: [UnAuthenticatedGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [IsAuthenticatedGuard] },
  { path: 'activos', component: ActivosComponent, canActivate: [IsAuthenticatedGuard] },
  { path: 'activos/nuevo', component: ActivoFormComponent, canActivate: [IsAuthenticatedGuard] },
  { path: 'activos/editar/:id', component: ActivoFormComponent, canActivate: [IsAuthenticatedGuard] },
  { path: 'perfil', component: PerfilComponent, canActivate: [IsAuthenticatedGuard] },
  { path: '**', redirectTo: '/dashboard' }
];
