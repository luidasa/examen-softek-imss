import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ActivosService } from '../../services/activos.service';
import { Activo, FiltroActivos } from '../../models';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-activos',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './activos.component.html',
  styleUrl: './activos.component.css',
})
export class ActivosComponent implements OnInit {
  activos = signal<Activo[]>([]);
  cargando = signal<boolean>(false);
  errorMessage = signal<string>('');
  showFilters = signal<boolean>(false);
  pageIndex = signal<number>(1);
  pageSize = signal<number>(5);
  isFirstPage = signal<boolean>(true);
  isLastPage = signal<boolean>(true);

  filtros: FiltroActivos = {
    numeroSerie: '',
    marcaModelo: '',
    estado: undefined,
    minimoCosto: undefined,
    maximoCosto: undefined,
  };

  constructor(
    private authService: AuthService,
    private activosService: ActivosService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.cargarActivos();
  }

  cargarActivos(): void {
    this.cargando.set(true);
    this.errorMessage.set('');

    this.activosService.findByFilter(this.filtros, this.pageIndex(), this.pageSize()).subscribe({
      next: (activos) => {
        this.isFirstPage.set(activos.first);
        this.isLastPage.set(activos.last);
        this.activos.set(activos.content);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar activos:', error);
        this.errorMessage.set(
          'Error al cargar los activos. Verifica que el servidor esté disponible.',
        );
        this.cargando.set(false);
      },
    });
  }

  aplicarFiltros(): void {
    // Limpiar valores vacíos
    const filtrosLimpiados: FiltroActivos = {};

    if (this.filtros.numeroSerie?.trim()) {
      filtrosLimpiados.numeroSerie = this.filtros.numeroSerie.trim();
    }
    if (this.filtros.marcaModelo?.trim()) {
      filtrosLimpiados.marcaModelo = this.filtros.marcaModelo.trim();
    }
    if (this.filtros.estado?.trim()) {
      filtrosLimpiados.estado = this.filtros.estado.trim();
    }
    if (this.filtros.minimoCosto !== undefined && this.filtros.minimoCosto !== null) {
      filtrosLimpiados.minimoCosto = this.filtros.minimoCosto;
    }
    if (this.filtros.maximoCosto !== undefined && this.filtros.maximoCosto !== null) {
      filtrosLimpiados.maximoCosto = this.filtros.maximoCosto;
    }

    this.filtros = filtrosLimpiados;
    this.cargarActivos();
  }

  limpiarFiltros(): void {
    this.filtros = {
      numeroSerie: '',
      marcaModelo: '',
      estado: '',
      minimoCosto: undefined,
      maximoCosto: undefined,
    };
    this.cargarActivos();
  }

  toggleFilters(): void {
    this.showFilters.update((value) => !value);
  }

  crearActivo(): void {
    this.router.navigate(['/activos/nuevo']);
  }

  editarActivo(id: string | undefined): void {
    if (id) {
      this.router.navigate(['/activos/editar', id]);
    }
  }

  protected cambiarPagina(number: number) {

    if (this.activos().length && number < 0 && !this.isFirstPage()) {
      this.pageIndex.set(this.pageIndex() - 1) ;
    }

    if (this.activos().length && number > 0 && !this.isLastPage()) {
      this.pageIndex.set(this.pageIndex() + 1);
    }

    this.cargarActivos();

  }
}
