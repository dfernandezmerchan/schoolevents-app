import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem, IonSelect,
  IonSelectOption, IonTextarea
} from '@ionic/angular';
import {HeaderComponent} from "../../componentes/header/header.component";
import {addIcons} from "ionicons";
import {
  addCircleOutline,
  businessOutline,
  calendarOutline,
  documentTextOutline,
  personOutline,
  timeOutline
} from "ionicons/icons";
import {Eventoservice} from "../../servicios/Evento/eventoservice";
import {UsuarioService} from "../../servicios/usuario/usuario-service";
import {EventoRequest} from "../../modelos/Request/eventoRequest";

@Component({
  selector: 'app-crearevento',
  templateUrl: './crearevento.page.html',
  styleUrls: ['./crearevento.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, IonButton, IonIcon, IonInput, IonItem, IonSelectOption, IonSelect, IonTextarea, HeaderComponent]
})
export class CreareventoPage implements OnInit {

  private eventoService = inject(Eventoservice);
  private usuarioService = inject(UsuarioService);


  idOrganizador: number | null = null;

  titulo: string = '';
  descripcion: string = '';
  estado: string = 'BORRADOR';

  fechaini: string = '';
  fechafin: string = '';
  fechalimite: string = '';

  idLugar: number | null = null;
  idCategoria: number | null = null;
  idsCursos: number[] = [];


  constructor() {

    addIcons({
      calendarOutline,
      documentTextOutline,
      timeOutline,
      businessOutline,
      personOutline,
      addCircleOutline
    });


  }

  ngOnInit() {
    this.usuarioService.obtenerPerfil().subscribe({
      next: (usuario) => {
        this.idOrganizador = usuario.id;
        console.log('ID del organizador:', this.idOrganizador);
      },
      error: (error) => {
        console.error('Error al obtener el perfil:', error);
      }
    });
  }

  crearEvento() {

    const nuevoEvento: EventoRequest = {
      titulo: this.titulo,
      descripcion: this.descripcion,
      fechaini: this.fechaini,
      fechafin: this.fechafin,
      fechalimite: this.fechalimite || null,
      estado: 'BORRADOR',
      idLugar: this.idLugar!,
      idCategoria: this.idCategoria!,
      idOrganizador: this.idOrganizador!,
      idsCursos: this.idsCursos
    };

    console.log('Evento que vamos a enviar:', nuevoEvento);
  }

}
