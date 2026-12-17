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

  evento = signal<Evento | undefined>(undefined);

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


  id = input<string>();

  inscrito = false;

  // get evento(): Evento | undefined {
  //   // return eventos.find(e => e.id === Number(this.id()));
  // }



  modalAbierto = false;

  inscribirse() {
    this.inscrito = true;
  }

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  cancelarInscripcion() {
    this.inscrito = false;
    this.modalAbierto = false;
  }

}
