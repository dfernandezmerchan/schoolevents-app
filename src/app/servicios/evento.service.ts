
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Evento } from '../modelos/evento';
import { Pagina } from '../modelos/pagina';
import { environment } from '../../environments/environment';

@Service()
export class EventoService {

  private http = inject(HttpClient);

  listarEventos(): Observable<Pagina<Evento>> {
    return this.http.get<Pagina<Evento>>(
      `${environment.apiUrl}/eventos`
    );
  }

  buscarPorId(id: number): Observable<Evento> {
    return this.http.get<Evento>(
      `${environment.apiUrl}/eventos/${id}`
    );
  }

}
