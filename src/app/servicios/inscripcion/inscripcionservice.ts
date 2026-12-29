import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { InscripcionRequest } from '../../modelos/Request/inscripcionRequest';
import { InscripcionResponse } from '../../modelos/Response/inscripcionResponse';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {

  private http = inject(HttpClient);

  inscribirse(datos: InscripcionRequest): Observable<InscripcionResponse> {
    return this.http.post<InscripcionResponse>(
      environment.apiUrl + '/inscripciones',
      datos
    );
  }

  cancelarInscripcion(eventoId: number, usuarioId: number): Observable<void> {
    return this.http.delete<void>(
      environment.apiUrl + `/inscripciones/${eventoId}/${usuarioId}`
    );
  }

  misInscripciones(): Observable<InscripcionResponse[]> {
    return this.http.get<InscripcionResponse[]>(
      environment.apiUrl + '/inscripciones/mis-eventos'
    );
  }
}
