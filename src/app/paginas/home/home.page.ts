import {Component, inject, OnInit, signal} from '@angular/core';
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
  IonFabButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {addOutline, searchOutline} from 'ionicons/icons';

import { HeaderComponent } from "../../componentes/header/header.component";
import { TarjetaeventoComponent } from "../../componentes/tarjetaevento/tarjetaevento.component";

import { Evento } from '../../modelos/evento';

import { RouterLink } from "@angular/router";
import {EventoService} from "../../servicios/evento.service";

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
export class HomePage implements OnInit{


  private eventoService = inject(EventoService);

  eventos = signal<Evento[]>([]);

  constructor() {
    addIcons({
      addOutline,
      searchOutline
    });
  }

  ngOnInit() {
    this.eventoService.listarEventos().subscribe((eventos) => {
      this.eventos.set(eventos);
    })
  }


}
