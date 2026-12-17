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
  IonFabButton, ViewWillEnter, IonSelectOption, IonSelect, IonList, IonItem
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {addOutline, searchOutline} from 'ionicons/icons';

import { HeaderComponent } from "../../componentes/header/header.component";
import { TarjetaeventoComponent } from "../../componentes/tarjetaevento/tarjetaevento.component";

import { Evento } from '../../modelos/Evento';

import { RouterLink } from "@angular/router";
import {Eventoservice} from "../../servicios/eventoservice";
import {Categoria} from "../../modelos/categoria/Categoria";
import {CategoriaService} from "../../servicios/categoria/categoriaservice";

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
    RouterLink,
    IonList,
    IonItem
  ],
})
export class HomePage implements ViewWillEnter {

  eventos = signal<Evento[]>([]);
  ServicioEvento: Eventoservice = inject(Eventoservice);

  categorias = signal<Categoria[]>([]);
  ServicioCategoria = inject(CategoriaService);
  categoriaSeleccionada = signal<string | null>(null);
  categoriaIdSeleccionada = signal<number | null>(null);

  estadoSeleccionado: string = 'PUBLICADO';

  constructor() {
    addIcons({
      addOutline,
      searchOutline
    });
  }

  ionViewWillEnter(): void {
    this.cargarEventos(undefined, this.estadoSeleccionado);
    this.cargarCategorias();
  }

  cargarEventos(
    categoriaid?: number | null,
    estado?: string,
    titulo?: string
  ): void {

    this.ServicioEvento.buscarEventos(categoriaid ?? undefined, estado, titulo).subscribe({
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

    console.log('Categoría:', this.categoriaIdSeleccionada());
    console.log('Estado:', this.estadoSeleccionado);
    console.log('Título:', titulo);

    this.cargarEventos(
      this.categoriaIdSeleccionada(),
      this.estadoSeleccionado,
      titulo
    );
  }

  cambiarEstado(event: any): void {
    this.estadoSeleccionado = event.detail.value;

    this.cargarEventos(
      this.categoriaIdSeleccionada(),
      this.estadoSeleccionado
    );
  }

  cargarCategorias(): void {
    this.ServicioCategoria.listarCategorias().subscribe({
      next: (data) => {
        console.log('CATEGORÍAS RECIBIDAS:', data);
        this.categorias.set(data);
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }

  borrarFiltro(): void {
    this.categoriaSeleccionada.set(null);
    this.categoriaIdSeleccionada.set(null);

    this.cargarEventos(undefined, this.estadoSeleccionado);
  }

}
