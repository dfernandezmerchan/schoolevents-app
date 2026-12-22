import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Usuario } from '../../modelos/Usuario/Usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private http = inject(HttpClient);

  obtenerPerfil(): Observable<Usuario> {
    return this.http.get<Usuario>(
      environment.apiUrl + '/usuario/perfil'
    );
  }

  actualizarModoOscuro(modoOscuro: boolean): Observable<Usuario> {
    return this.http.put<Usuario>(
      environment.apiUrl + '/usuario/preferencias/modo-oscuro',
      { modoOscuro }
    );
  }
}
