import {Evento} from "./Evento";

export interface PaginaEvento {
  content: Evento[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
