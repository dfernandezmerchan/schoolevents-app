export interface EventoRequest {
  titulo: string;
  descripcion: string;
  fechaini: string;
  fechafin: string;
  fechalimite: string | null;
  estado: 'BORRADOR' | 'PUBLICADO' | 'FINALIZADO' | 'CANCELADO';
  idLugar: number;
  idCategoria: number;
  idOrganizador: number;
  idsCursos: number[];
}
