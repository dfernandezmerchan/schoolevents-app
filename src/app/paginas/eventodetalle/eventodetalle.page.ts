import {Component, OnInit, input, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonButton,
  IonContent, IonFab, IonFabButton, IonFabList,
  IonIcon,
  IonModal
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  heartOutline,
  location,
  alertCircleOutline,
  checkmarkCircleOutline, listOutline, peopleOutline, checkmarkOutline
} from 'ionicons/icons';

import { HeaderComponent } from "../../componentes/header/header.component";
import { FotoeventoComponent } from "../../componentes/fotoevento/fotoevento.component";
import { Evento } from '../../modelos/Evento';
import {RouterLink} from "@angular/router";
import { Eventoservice } from '../../servicios/Evento/eventoservice';
import { InscripcionService } from '../../servicios/inscripcion/inscripcionservice';
import { UsuarioService } from '../../servicios/usuario/usuario-service';


@Component({
  selector: 'app-eventodetalle',
  templateUrl: './eventodetalle.page.html',
  styleUrls: ['./eventodetalle.page.scss'],
  imports: [
    IonContent,
    CommonModule,
    FormsModule,
    IonIcon,
    IonButton,
    HeaderComponent,
    IonModal,
    FotoeventoComponent,
    IonFab,
    IonFabButton,
    IonFabList,
    RouterLink

  ]
})
export class EventodetallePage {

  private eventoService = inject(Eventoservice);
  private inscripcionService = inject(InscripcionService);
  private usuarioService = inject(UsuarioService);

  evento = signal<Evento | undefined>(undefined);
  estadoInscripcion = signal<string | null>(null);
  id = input<string>();
  inscrito = signal(false);
  modalAbierto = signal(false);

  constructor() {
    addIcons({
      heartOutline,
      location,
      alertCircleOutline,
      checkmarkCircleOutline,
      peopleOutline,
      checkmarkOutline,
      listOutline
    });
  }

  ionViewWillEnter() {
    console.log('ID AL ENTRAR:', this.id());

    const idEvento = Number(this.id());

    this.inscripcionService.misInscripciones().subscribe({
      next: (respuesta) => {
        console.log('ID DEL EVENTO ACTUAL:', idEvento);
        console.log('MIS INSCRIPCIONES:', respuesta);

        const inscripcionActual = respuesta.find(
          inscripcion => inscripcion.idEvento === idEvento &&
            inscripcion.estado !== 'CANCELADA'
        );

        if (inscripcionActual) {
          this.inscrito.set(true);
          this.estadoInscripcion.set(inscripcionActual.estado);
        } else {
          this.inscrito.set(false);
          this.estadoInscripcion.set(null);
        }
      },
      error: (error) => {
        console.error('ERROR AL CONSULTAR INSCRIPCIONES:', error);
      }
    });

    console.log('ID CONVERTIDO:', idEvento);

    this.eventoService.buscarPorId(idEvento).subscribe({
      next: (respuesta) => {
        console.log('EVENTO RECIBIDO:', respuesta);
        this.evento.set(respuesta);
        },
      error: (error) => {
        console.error('ERROR AL CARGAR:', error);
      }
    });
  }




  inscribirse() {
    const idEvento = Number(this.id());

    this.usuarioService.obtenerPerfil().subscribe({
      next: (usuario) => {
        const datos = {
          idEvento: idEvento,
          idUsuario: usuario.id,
          estado: null
        };

        this.inscripcionService.inscribirse(datos).subscribe({
          next: (respuesta) => {
            console.log('INSCRIPCIÓN REALIZADA:', respuesta);
            this.inscrito.set(true);
            this.estadoInscripcion.set(respuesta.estado);
            this.actualizarPlazasLibres(idEvento);
          },
          error: (error) => {
            console.error('ERROR AL INSCRIBIRSE:', error);
          }
        });
      },
      error: (error) => {
        console.error('ERROR AL OBTENER USUARIO:', error);
      }
    });
  }

  abrirModal() {
    this.modalAbierto.set(true);
  }

  cerrarModal() {
    this.modalAbierto.set(false);
  }

  cancelarInscripcion() {
    const idEvento = Number(this.id());

    this.usuarioService.obtenerPerfil().subscribe({
      next: (usuario) => {
        this.inscripcionService.cancelarInscripcion(idEvento, usuario.id).subscribe({
          next: () => {
            console.log('INSCRIPCIÓN CANCELADA');

            this.inscrito.set(false);
            this.modalAbierto.set(false);

            this.actualizarPlazasLibres(idEvento);
            this.estadoInscripcion.set(null);
          },
          error: (error) => {
            console.error('ERROR AL CANCELAR INSCRIPCIÓN:', error);
          }
        });
      },
      error: (error) => {
        console.error('ERROR AL OBTENER USUARIO:', error);
      }
    });
  }

  actualizarPlazasLibres(idEvento: number) {
    this.eventoService.buscarPorId(idEvento).subscribe({
      next: (respuesta) => {
        this.evento.update(eventoActual => {
          if (!eventoActual) {
            return eventoActual;
          }

          return {
            ...eventoActual,
            plazasLibres: respuesta.plazasLibres
          };
        });
      },
      error: (error) => {
        console.error('ERROR AL ACTUALIZAR LAS PLAZAS:', error);
      }
    });
  }

}
