
import {Component, EventEmitter, Input, Output, signal, ViewChild} from '@angular/core';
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

}
