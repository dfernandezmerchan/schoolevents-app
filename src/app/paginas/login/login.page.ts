import {Component, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonButton } from '@ionic/angular';
import {Router} from "@angular/router";
import {AuthService} from "../../servicios/autenticacion/auth-service";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, IonInput, IonButton, FormsModule],
})
export class LoginPage {

  private authService = inject(AuthService);
  private router = inject(Router);

  username: string = '';
  password: string = '';

  iniciarSesion() {

    this.authService.login(this.username, this.password).subscribe({

      next: (respuesta) => {

        console.log('Respuesta del servidor:', respuesta);

        this.authService.guardarToken(respuesta.token);

        this.router.navigate(['/app/home']);

      },

      error: (error) => {

        console.error('Error al iniciar sesión:', error);

      }

    });

    this.username = '';
    this.password = '';

  }

}
