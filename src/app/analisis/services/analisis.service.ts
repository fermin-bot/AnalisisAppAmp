import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RegistroAnalisis, FiltrosAnalisis } from '../models/analisis.model';

@Injectable({
  providedIn: 'root'
})
export class AnalisisService {
  private baseUrl = 'http://localhost:17567/api/taller';
  private apiUrl = `${this.baseUrl}/analisis`;

  constructor(private http: HttpClient) { }

  getProyectos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/proyectos`).pipe(
      map(items => items.map(item => ({
        codigo: item.id.toString(),
        nombre: item.desc
      })))
    );
  }

  getFabricantes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/fabricantes`).pipe(
      map(items => items.map(item => ({
        codigo: item.id.toString(),
        nombre: item.desc
      })))
    );
  }

  getUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usuarios`).pipe(
      map(items => items.map(item => ({
        codigo: item.id.toString(),
        nombre: `${item.nombre} ${item.apellidos}`
      })))
    );
  }

  getAnalisisData(filtros: FiltrosAnalisis): Observable<RegistroAnalisis[]> {
    let params = new HttpParams();

    // if (filtros.fechaDesde) {
      params = params.set('fechaDesde', filtros.fechaDesde || '');
    // }
    // if (filtros.fechaHasta) {
      params = params.set('fechaHasta', filtros.fechaHasta || '');
    // }
    // if (filtros.par_codtra) {
      params = params.set('par_codtra', filtros.par_codtra || '');
    // }
    // if (filtros.par_codusu) {
      params = params.set('par_codusu', filtros.par_codusu || '');
    // }
    // if (filtros.par_codpro) {
      params = params.set('par_codpro', filtros.par_codpro || '');
    // }
    // if (filtros.par_codfab) {
      params = params.set('par_codfab', filtros.par_codfab || '');
    // }
    // if (filtros.par_valido !== undefined && filtros.par_valido !== null && filtros.par_valido !== '') {
      params = params.set('par_valido', filtros.par_valido?.toString() || '');
    // }
    console.log(this.apiUrl)
    console.log(params)
    return this.http.post<RegistroAnalisis[]>(this.apiUrl, params);
  }
}
