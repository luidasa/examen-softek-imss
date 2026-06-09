import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ActivosService } from '../../services/activos.service';
import { Activo } from '../../models';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-activo-form',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './activo-form.component.html',
  styleUrl: './activo-form.component.css'
})
export class ActivoFormComponent implements OnInit {
  isEditing = signal<boolean>(false);
  cargando = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  activoId = signal<string | null>(null);

  categorias = [
    'Computadoras',
    'Periféricos',
    'Mobiliario',
    'Equipo Médico',
    'Equipos de Red',
    'Software',
    'Otros'
  ];

  estados = [
    'Activo',
    'Inactivo',
    'Dañado',
    'Mantenimiento',
    'Descartado'
  ];

  activo = signal<Activo>({
    idTecnico: '',
    folioInventario: '',
    numeroSerie: '',
    marcaModelo: '',
    estado: 'Activo',
    costoAdquisicion: 0,
    fechaIngreso: new Date().toISOString().split('T')[0],
    categoria: ''
  });

  constructor(
    private activosService: ActivosService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.activoId.set(params['id']);
        this.isEditing.set(true);
        this.cargarActivo(params['id']);
      }
    });
  }

  cargarActivo(id: string): void {
    this.cargando.set(true);
    this.errorMessage.set('');

    this.activosService.getById(id).subscribe({
      next: (data) => {
        this.activo.set(data);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar activo:', error);
        this.errorMessage.set('Error al cargar el activo. Por favor, intente más tarde.');
        this.cargando.set(false);
      }
    });
  }

  onSubmit(): void {
    if (!this.validar()) {
      return;
    }

    this.cargando.set(true);
    this.errorMessage.set('');

    const activo = this.activo();

    if (this.isEditing()) {
      // Actualizar activo existente
      this.activosService.updateActivo(this.activoId()!, activo).subscribe({
        next: () => {
          this.successMessage.set('Activo actualizado exitosamente');
          this.cargando.set(false);
          setTimeout(() => {
            this.router.navigate(['/activos']);
          }, 1500);
        },
        error: (error) => {
          console.error('Error al actualizar activo:', error);
          this.errorMessage.set('Error al actualizar el activo. Por favor, intente más tarde.');
          this.cargando.set(false);
        }
      });
    } else {
      // Crear nuevo activo
      this.activosService.createActivo(activo).subscribe({
        next: () => {
          this.successMessage.set('Activo creado exitosamente');
          this.cargando.set(false);
          setTimeout(() => {
            this.router.navigate(['/activos']);
          }, 1500);
        },
        error: (error) => {
          console.error('Error al crear activo:', error);
          this.errorMessage.set('Error al crear el activo. Por favor, intente más tarde.');
          this.cargando.set(false);
        }
      });
    }
  }

  validar(): boolean {
    const activo = this.activo();

    if (!activo.idTecnico.trim()) {
      this.errorMessage.set('El ID Técnico es requerido');
      return false;
    }

    if (!activo.folioInventario.trim()) {
      this.errorMessage.set('El Folio de Inventario es requerido');
      return false;
    }

    if (!activo.numeroSerie.trim()) {
      this.errorMessage.set('El Número de Serie es requerido');
      return false;
    }

    if (!activo.marcaModelo.trim()) {
      this.errorMessage.set('La Marca/Modelo es requerida');
      return false;
    }

    if (!activo.estado) {
      this.errorMessage.set('El Estado es requerido');
      return false;
    }

    if (activo.costoAdquisicion <= 0) {
      this.errorMessage.set('El Costo de Adquisición debe ser mayor a 0');
      return false;
    }

    if (!activo.fechaIngreso) {
      this.errorMessage.set('La Fecha de Ingreso es requerida');
      return false;
    }

    if (!activo.categoria) {
      this.errorMessage.set('La Categoría es requerida');
      return false;
    }

    return true;
  }

  cancelar(): void {
    this.router.navigate(['/activos']);
  }
}
