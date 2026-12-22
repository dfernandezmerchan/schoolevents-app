export interface Usuario {
  id: number;
  nombre: string;
  apellido1: string;
  apellido2: string | null;
  email: string;
  username: string;
  fechanac: string;
  fechains: string;
  rol: string;
  curso: string | null;
  modoOscuro: boolean;
}
