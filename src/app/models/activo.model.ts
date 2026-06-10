
export interface Categoria {

  id?: number;
  nombre?: string;
  prefijo?: string;
}



export interface Activo {
  id?: string;
  idTecnico: string;
  folioInventario: string;
  numeroSerie: string;
  marcaModelo: string;
  estado: string;
  costoAdquisicion: number;
  fechaIngreso: string;
  categoria: any;
}
