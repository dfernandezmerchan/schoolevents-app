import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Curso } from '../../modelos/cursos/curso';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private http = inject(HttpClient);

  listarCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>('/api/v1/cursos');
  }
}
