import {Component, inject, OnInit, signal} from '@angular/core';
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
import { CategoriaService } from '../../servicios/categoria/categoriaservice';
import { LugarService } from '../../servicios/lugar/lugarservice';
import { Categoria } from '../../modelos/categoria/Categoria';
import { Lugar } from '../../modelos/lugar/lugar';
import { CursoService } from '../../servicios/curso/cursoservice';
import { Curso } from '../../modelos/cursos/curso';

@Component({
  selector: 'app-crearevento',
  templateUrl: './crearevento.page.html',
  styleUrls: ['./crearevento.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, IonButton, IonIcon, IonInput, IonItem, IonSelectOption, IonSelect, IonTextarea, HeaderComponent]
})
export class CreareventoPage implements OnInit {

  private eventoService = inject(Eventoservice);
  private usuarioService = inject(UsuarioService);
  private categoriaService = inject(CategoriaService);
  private lugarService = inject(LugarService);
  private cursoService: CursoService = inject(CursoService);

  categorias = signal<Categoria[]>([]);
  lugares = signal<Lugar[]>([]);
  cursos = signal<Curso[]>([]);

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

    // Obtener el organizador
    this.usuarioService.obtenerPerfil().subscribe({
      next: (usuario) => {
        this.idOrganizador = usuario.id;
        console.log('ID del organizador:', this.idOrganizador);
      },
      error: (error) => {
        console.error('Error al obtener el perfil:', error);
      }
    });

    // Obtener categorías
    this.categoriaService.listarCategorias().subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        console.log('Categorías:', this.categorias());
      },
      error: (error) => {
        console.error('Error al cargar categorías:', error);
      }
    });

    // Obtener lugares
    this.lugarService.listarLugares().subscribe({
      next: (lugares) => {
        this.lugares.set(lugares);
        console.log('Lugares:', this.lugares());
      },
      error: (error) => {
        console.error('Error al cargar lugares:', error);
      }
    });

    // Obtener cursos
    this.cursoService.listarCursos().subscribe({
      next: (cursos) => {
        this.cursos.set(cursos);
        console.log('Cursos:', this.cursos());
      },
      error: (error) => {
        console.error('Error al cargar cursos:', error);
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

    this.eventoService.crearEvento(nuevoEvento).subscribe({
      next: (respuesta) => {
        console.log('Evento creado correctamente:', respuesta);
      },
      error: (error) => {
        console.error('Error al crear el evento:', error);
        console.log('Detalles de validación:', error.error);
      }
    });
  }

}
