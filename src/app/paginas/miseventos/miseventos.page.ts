import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonIcon,
  IonLabel,
  IonSegment,
  IonSegmentButton
} from '@ionic/angular';
import {
  TarjetaeventocomprimidaComponent
} from "../../componentes/tarjetaeventocomprimida/tarjetaeventocomprimida.component";
import {HeaderComponent} from "../../componentes/header/header.component";
import {Evento} from "../../modelos/Evento";
import { signal, inject } from '@angular/core';
import { InscripcionService } from '../../servicios/inscripcion/inscripcionservice';
import { InscripcionResponse } from '../../modelos/Response/inscripcionResponse';
import {Eventoservice} from "../../servicios/Evento/eventoservice";
import {TarjetaeventoComponent} from "../../componentes/tarjetaevento/tarjetaevento.component";


@Component({
  selector: 'app-miseventos',
  templateUrl: './miseventos.page.html',
  styleUrls: ['./miseventos.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, HeaderComponent, TarjetaeventoComponent, IonIcon, IonSegment, IonSegmentButton, IonLabel]
})
export class MiseventosPage {

  private inscripcionService = inject(InscripcionService);
  private eventoService = inject(Eventoservice);

  eventos = signal<Evento[]>([]);
  inscripciones = signal<InscripcionResponse[]>([]);
  eventosInscrito = signal<Evento[]>([]);
  eventosEnEspera = signal<Evento[]>([]);

  estadoSeleccionado = signal('CONFIRMADA');

  cambiarEstado(evento: any) {
    if (evento.detail.value) {
      this.estadoSeleccionado.set(evento.detail.value);
    }
  }

  cargarMisEventos() {
    this.eventos.set([]);
    this.inscripciones.set([]);
    this.eventosInscrito.set([]);
    this.eventosEnEspera.set([]);

    this.inscripcionService.misInscripciones().subscribe({
      next: (respuesta) => {

        const activas = respuesta.filter(
          inscripcion =>
            inscripcion.estado === 'CONFIRMADA' ||
            inscripcion.estado === 'EN_ESPERA'
        );

        this.inscripciones.set(activas);

        activas.forEach(inscripcion => {
          this.eventoService.buscarPorId(inscripcion.idEvento).subscribe({
            next: (evento) => {
              this.eventos.update(lista => [...lista, evento]);

              if (inscripcion.estado === 'CONFIRMADA') {
                this.eventosInscrito.update(lista => [...lista, evento]);
              } else if (inscripcion.estado === 'EN_ESPERA') {
                this.eventosEnEspera.update(lista => [...lista, evento]);
              }
            },
            error: (error) => {
              console.error('ERROR AL CARGAR EL EVENTO:', error);
            }
          });
        });
      },
      error: (error) => {
        console.error('ERROR AL CARGAR MIS INSCRIPCIONES:', error);
      }
    });
  }

  ionViewWillEnter() {
    this.cargarMisEventos();
  }

}
