import {inject, Service} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";

@Service()
export class LoginService {

  private http = inject(HttpClient);

  private usuarioDatos = new BehaviorSubject<UsuarioDatos | null>(null);



  hacerLogin(form: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`api/v1/login`, form);
  }



}
