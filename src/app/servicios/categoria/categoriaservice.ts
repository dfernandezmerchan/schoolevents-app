import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Categoria} from "../../modelos/categoria/Categoria";

@Injectable({
  providedIn: 'root'
})

export class CategoriaService {

  private http = inject(HttpClient);

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>('/api/v1/categoria');
  }
}
