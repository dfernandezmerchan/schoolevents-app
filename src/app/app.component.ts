import {Component, inject} from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import {addIcons} from "ionicons";
import {
  bookOutline,
  personOutline,
  pulseOutline,
  water,
  calendarOutline,
  heartOutline,
  waterOutline,
  notificationsOutline,
} from "ionicons/icons";
import {UsuarioService} from "./servicios/usuario/usuario-service";
import {AuthService} from "./servicios/autenticacion/auth-service";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {

  private usuarioService = inject(UsuarioService);
  private authService = inject(AuthService);

  constructor() {
    addIcons({
      bookOutline,
      waterOutline,
      pulseOutline,
      personOutline,
      water,
      calendarOutline,
      heartOutline,
      notificationsOutline
    });

    // Comprobar si hay una sesión iniciada
    if (this.authService.isAuthenticated()) {

      // Cargar la preferencia del usuario
      this.usuarioService.obtenerPerfil().subscribe({
        next: (respuesta) => {
          document.documentElement.classList.toggle(
            'ion-palette-dark',
            respuesta.modoOscuro
          );
        },
        error: (error) => {
          console.error('Error al cargar las preferencias:', error);
        }
      });

    }
  }
}
