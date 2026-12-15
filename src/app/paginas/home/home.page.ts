import {Component, inject, signal} from '@angular/core';
import {
  IonContent,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonPopover,
  IonFab,
  IonFabButton, ViewWillEnter
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {addOutline, searchOutline} from 'ionicons/icons';

import { HeaderComponent } from "../../componentes/header/header.component";
import { TarjetaeventoComponent } from "../../componentes/tarjetaevento/tarjetaevento.component";

import { Evento } from '../../modelos/Evento';

import { RouterLink } from "@angular/router";
import {Eventoservice} from "../../servicios/eventoservice";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonContent,
    IonButton,
    IonIcon,
    IonSearchbar,
    TarjetaeventoComponent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonPopover,
    IonFab,
    IonFabButton,
    HeaderComponent,
    RouterLink
  ],
})
export class HomePage implements ViewWillEnter {

  eventos = signal<Evento[]>([]);
  ServicioEvento: Eventoservice = inject(Eventoservice);

  constructor() {
    addIcons({
      addOutline,
      searchOutline
    });
  }

  ionViewWillEnter(): void {
    this.cargarEventos(undefined, 'PUBLICADO');
  }

  cargarEventos(
    categoriaid?: number,
    estado?: string,
    titulo?: string
  ): void {

    this.ServicioEvento.buscarEventos(categoriaid, estado, titulo).subscribe({
      next: (data) => {
        this.eventos.set(data.content);
        console.log(data);
      },
      error: (error) => {
        console.error('Error al cargar eventos:', error);
      }
    });
  }

  buscarEvento(event: any): void {

    const titulo = event.detail.value;

    this.cargarEventos(
      undefined,
      undefined,
      titulo
    );
  }

  cambiarEstado(event: any): void {

    const estado = event.detail.value;

    this.cargarEventos(
      undefined,
      estado
    );
  }

}
