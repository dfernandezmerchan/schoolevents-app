import {Component, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {
  IonContent,
  IonIcon, IonItem, IonLabel, IonList,
  IonRouterLink,
  IonToggle,
  ToggleCustomEvent
} from '@ionic/angular';
import {addIcons} from "ionicons";
import {informationCircleOutline, logOutOutline, moonOutline, notificationsOutline} from "ionicons/icons";
import {HeaderComponent} from "../../componentes/header/header.component";
import {UsuarioService} from "../../servicios/usuario/usuario-service";
import {Usuario} from "../../modelos/Usuario/Usuario";
import {AuthService} from "../../servicios/autenticacion/auth-service";
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, IonRouterLink, RouterLink, IonToggle, IonIcon, IonList, IonItem, IonLabel, HeaderComponent]
})
export class PerfilPage {

  usuario = signal<Usuario | null>(null);
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);
  private authService = inject(AuthService);
  private alertController = inject(AlertController);

  constructor() {
    addIcons({
      logOutOutline,
      informationCircleOutline,
      notificationsOutline,
      moonOutline
    });
  }

  ionViewWillEnter() {
    this.usuarioService.obtenerPerfil().subscribe({
      next: (respuesta) => {
        this.usuario.set(respuesta);

        document.documentElement.classList.toggle(
          'ion-palette-dark',
          respuesta.modoOscuro
        );
      },
      error: (error) => console.error('Error al cargar el perfil:', error)
    });
  }

  isEditing = false;

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  cambiarTema(evento: ToggleCustomEvent) {
    const activado = evento.detail.checked;

    this.usuarioService.actualizarModoOscuro(activado).subscribe({
      next: (respuesta) => {
        this.usuario.set(respuesta);

        document.documentElement.classList.toggle(
          'ion-palette-dark',
          respuesta.modoOscuro
        );
      },
      error: (error) => {
        console.error('Error al guardar el modo oscuro:', error);
      }
    });
  }

  async cerrarSesion() {

    const alerta = await this.alertController.create({
      header: 'Cerrar sesión',
      message: '¿Estás seguro de que quieres cerrar sesión?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Cerrar sesión',
          role: 'confirm',
          handler: () => {
            this.authService.cerrarSesion();
            this.router.navigateByUrl('/login', { replaceUrl: true });
          }
        }
      ]
    });

    await alerta.present();
  }

}
