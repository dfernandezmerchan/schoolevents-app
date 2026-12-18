import {Injectable, Service, inject} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {PaginaEvento} from "../../modelos/PaginaEvento";
import {Evento} from "../../modelos/Evento";
import {EventoRequest} from "../../modelos/Request/eventoRequest";

@Injectable({
  providedIn: 'root'
})

export class Eventoservice {

  private http = inject(HttpClient);

  buscarEventos(
    categoriaId?: number,
    estado?: string,
    titulo?: string,
    page: number = 0,
    size: number = 10
  ): Observable<PaginaEvento> {

    let params = new HttpParams();

    if (categoriaId !== undefined) {
      params = params.set('categoriaId', categoriaId);
    }

    if (estado) {
      params = params.set('estado', estado);
    }

    if (titulo) {
      params = params.set('titulo', titulo);
    }

    params = params.set('page', page);
    params = params.set('size', size);

    return this.http.get<PaginaEvento>('/api/v1/eventos', { params });
  }

  buscarPorId(id: number): Observable<Evento> {
    return this.http.get<Evento>(`api/v1/eventos/${id}`);
  }

  buscarEventosCalendario(mes: number, anio: number): Observable<Evento[]> {

    let params = new HttpParams();

    params = params.set('mes', mes);
    params = params.set('anio', anio);

    return this.http.get<Evento[]>('/api/v1/eventos/calendario', { params });
  }



  crearEvento(evento: EventoRequest): Observable<Evento> {
    return this.http.post<Evento>('/api/v1/eventos', evento);
  }

}
