import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Activo, FiltroActivos } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ActivosService {
  private apiUrl = 'http://localhost:4200/api/activos';
  private backendApiUrl = 'http://localhost:8080/api/activos';

  constructor(private http: HttpClient) {}

  findByFilter(filtro: FiltroActivos): Observable<Activo[]> {
    return this.http.post<Activo[]>(`${this.apiUrl}/findByFilter`, filtro);
  }

  getAll(): Observable<Activo[]> {
    return this.findByFilter({});
  }

  getById(id: string): Observable<Activo> {
    return this.http.get<Activo>(`${this.backendApiUrl}/${id}`);
  }

  createActivo(activo: Activo): Observable<Activo> {
    return this.http.post<Activo>(this.backendApiUrl, activo);
  }

  updateActivo(id: string, activo: Activo): Observable<Activo> {
    return this.http.put<Activo>(`${this.backendApiUrl}/${id}`, activo);
  }
}
