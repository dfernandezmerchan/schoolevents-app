import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lugar } from '../../modelos/lugar/lugar';

@Injectable({
  providedIn: 'root'
})
export class LugarService {

  private http = inject(HttpClient);

  listarLugares(): Observable<Lugar[]> {
    return this.http.get<Lugar[]>('/api/v1/lugares');
  }

}
