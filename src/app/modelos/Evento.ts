
export interface RespuestaAPI {
  content: Evento[];
}

export interface Evento {
  id: number;
  titulo: string;
  descripcion: string;
  fechaini: string;
  fechafin: string;
  fechalimite: string;
  estado: 'BORRADOR' | 'PUBLICADO' | 'FINALIZADO' | 'CANCELADO';
  lugar: string;
  categoria: string;
  organizador: string;
  cursos: string[];
  plazasLibres: number | null;
}
