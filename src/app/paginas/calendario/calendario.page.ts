import {Component, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonTitle, IonToolbar} from '@ionic/angular';
import {CalendarioComponent} from "../../componentes/calendario/calendario.component";
import {TarjetaeventoComponent} from "../../componentes/tarjetaevento/tarjetaevento.component";
import {
  TarjetaeventocomprimidaComponent
} from "../../componentes/tarjetaeventocomprimida/tarjetaeventocomprimida.component";
import {HeaderComponent} from "../../componentes/header/header.component";
import {Evento} from "../../modelos/Evento";
import {Eventoservice} from "../../servicios/Evento/eventoservice";

@Component({
  selector: 'app-calendario-page',
  templateUrl: './calendario.page.html',
  styleUrls: ['./calendario.page.scss'],
  imports: [IonContent, IonHeader, CommonModule, FormsModule, CalendarioComponent, TarjetaeventocomprimidaComponent, HeaderComponent],
})
export class CalendarioPage {

  eventos: Evento[] = [];

  mesActual = signal(new Date().getMonth() + 1);
  anioActual = signal(new Date().getFullYear());

  fechaSeleccionada: string = " ";

  private eventoService = inject(Eventoservice);

  ionViewWillEnter() {
    this.cargarEventosMes();
  }

  get eventosDelDia(): Evento[] {
    return this.eventos.filter(evento => {
      const inicio = evento.fechaini.substring(0, 10);
      const fin = evento.fechafin.substring(0, 10);

      return this.fechaSeleccionada >= inicio &&
        this.fechaSeleccionada <= fin;
    });
  }

  cambiarMes(evento: {mes: number, anio: number}) {
    console.log('Mes recibido:', evento);

    this.mesActual.set(evento.mes);
    this.anioActual.set(evento.anio);

    this.fechaSeleccionada = '';

    this.cargarEventosMes();
  }

  cargarEventosMes() {

    this.eventoService.buscarEventosCalendario(
      this.mesActual(),
      this.anioActual()
    ).subscribe({
      next: (data) => {
        this.eventos = data;
      },
      error: (error) => {
        console.error('Error al cargar eventos', error);
      }
    });
  }




}
