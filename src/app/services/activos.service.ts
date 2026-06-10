import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Activo, Categoria, FiltroActivos } from '../models';
import { AuthService } from './auth.service';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root',
})
export class ActivosService {
  private backendApiUrl = 'http://localhost:8080/api/activos';

  private httpHeaders: HttpHeaders = new HttpHeaders({
    'content-type': 'application/json',
  });

  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  findByFilter(filtro: FiltroActivos, pageIndex: number, pageSize: number): Observable<Page> {
    const data = { pageIndex, pageSize };
    const params: HttpParams = new HttpParams().appendAll(data);
    const urlEndpoint = `${this.backendApiUrl}/findByFilter`;

    this.httpHeaders = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.authService.getToken()}`,
    });

    return this.http.post<Page>(urlEndpoint, filtro, {
      params,
      headers: this.httpHeaders,
    });
  }

  getAll(): Observable<Page> {
    return this.findByFilter({}, 0, 25); // Obtener los primeros 100 activos sin filtros
  }

  getById(id: string): Observable<Activo> {
    this.httpHeaders = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.authService.getToken()}`,
    });
    const urlEndpoint = `${this.backendApiUrl}/findById/${id}`;
    return this.http.get<Activo>(urlEndpoint, {
      headers: this.httpHeaders,
    });
  }

  createActivo(activo: Activo): Observable<Activo> {
    this.httpHeaders = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.authService.getToken()}`,
    });
    const urlEndpoint = `${this.backendApiUrl}/create`;
    return this.http.post<Activo>(urlEndpoint, activo, {
      headers: this.httpHeaders,
    });
  }

  updateActivo(id: string, activo: Activo): Observable<Activo> {
    this.httpHeaders = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.authService.getToken()}`,
    });
    const urlEndpoint = `${this.backendApiUrl}/update/${id}`;
    return this.http.put<Activo>(urlEndpoint, activo, {
      headers: this.httpHeaders,
    });
  }

  findAllCategories(): Observable<Categoria[]> {
    this.httpHeaders = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.authService.getToken()}`,
    });
    const urlEndpoint = `${this.backendApiUrl}/categorias`;
    return this.http.get<Categoria[]>(urlEndpoint, {
      headers: this.httpHeaders,
    });
  }
}
