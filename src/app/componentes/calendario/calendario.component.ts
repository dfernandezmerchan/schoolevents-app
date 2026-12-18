
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonButton, IonDatetime, IonIcon } from '@ionic/angular';
import { Evento } from '../../modelos/Evento';

@Component({
  selector: 'app-calendario',
  standalone: true,
  templateUrl: './calendario.component.html',
  imports: [
    IonDatetime,
    IonButton,
    IonIcon
  ],
  styleUrls: ['./calendario.component.scss']
})
export class CalendarioComponent {

  @Input() eventos: Evento[] = [];
  @Input() mes: number = new Date().getMonth() + 1;
  @Input() anio: number = new Date().getFullYear();

  @Output() fechaSeleccionada = new EventEmitter<string>();
  @Output() cambioMes = new EventEmitter<{ mes: number, anio: number }>();

  get fechaCalendario(): string {
    return `${this.anio}-${String(this.mes).padStart(2, '0')}-01`;
  }

  seleccionarFecha(event: any) {
    const fecha = event.detail.value;

    if (fecha) {
      this.fechaSeleccionada.emit(fecha.substring(0, 10));
    }
  }

  get fechasConEventos() {
    const fechas: any[] = [];

    this.eventos.forEach(evento => {
      const inicio = new Date(evento.fechaini);
      const fin = new Date(evento.fechafin);
      const fecha = new Date(inicio);

      while (fecha <= fin) {
        fechas.push({
          date: fecha.toISOString().substring(0, 10),
          textColor: 'var(--ion-color-primary-contrast)',
          backgroundColor: 'var(--ion-color-secondary)'
        });

        fecha.setDate(fecha.getDate() + 1);
      }
    });

    return fechas;
  }

  mesAnterior() {
    let mes = this.mes;
    let anio = this.anio;

    if (mes === 1) {
      mes = 12;
      anio--;
    } else {
      mes--;
    }

    console.log('Enviando nuevo mes:', mes, anio);

    this.cambioMes.emit({ mes, anio });
  }

  mesSiguiente() {
    let mes = this.mes;
    let anio = this.anio;

    if (mes === 12) {
      mes = 1;
      anio++;
    } else {
      mes++;
    }

    console.log('Enviando nuevo mes:', mes, anio);

    this.cambioMes.emit({ mes, anio });
  }
}
