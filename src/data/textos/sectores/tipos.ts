// Lo que la plantilla de sector recibe. Entre sectores solo cambian estos datos y las dos ilustraciones.
import type { Enlace, Servicio } from '../tipos';

export interface Campo {
  nombre: string;
  valor: string;
  /** Lo que se tachó en el papel antes de escribir el valor. */
  tachado?: string;
}

export interface Ficha {
  tipo: 'ficha';
  titulo: string;
  campos: Campo[];
}

/** El ejemplo de la cabecera: una ficha, una conversación o el mismo parte en papel y en tableta. */
export type Escena =
  | Ficha
  | { tipo: 'chat'; turnos: { quien: string; texto: string; propio: boolean }[] }
  | { tipo: 'parte'; hojas: { titulo: string; campos: Campo[] }[] };

/** Un párrafo, con o sin su arranque en negrita. */
export type Parrafo = string | { fuerte: string; texto: string };

export interface Tarea {
  titulo: string;
  /** Lo que suele pasar, donde el documento lo da aparte. */
  hoy?: string;
  texto: string;
  servicio: Servicio;
  /** El segundo servicio, cuando la tarea necesita dos. */
  tambien?: Servicio;
}

export interface Nota {
  titulo: string;
  parrafos: Parrafo[];
  /** Quién lo resuelve, con su enlace. */
  resuelve?: Servicio;
  /** Enlaces sueltos («Ver …»). */
  ver?: Servicio[];
}

export type Banda =
  | { tipo: 'tareas'; titulo: string; rotulos?: { hoy: string; texto: string }; tareas: Tarea[] }
  | {
      tipo: 'ficha';
      titulo: string;
      parrafos: Parrafo[];
      ficha?: Ficha;
      resuelve?: Servicio;
      enlace?: Enlace;
      modulo?: Servicio;
    }
  | { tipo: 'notas'; titulo?: string; notas: Nota[]; pie?: string; carpeta?: boolean };

export interface TextosSector {
  ruta: string;
  titulo: string;
  descripcion: string;
  /** El nombre del oficio, línea a línea, y lo que mide la más larga en cuerpos de letra. */
  nombre: { lineas: string[]; ancho: number };
  titular: string;
  entrada: string;
  enlaceCabecera?: Enlace;
  ejemplo: string;
  loResuelve: string;
  /** Cómo se dice cuando son dos servicios. */
  varios: { antes: string; y: string };
  escena?: Escena;
  bandas: Banda[];
  /** Solo asesorías: los enlaces a sus guías, antes del cierre. */
  guias?: { titulo: string; lista: Enlace[] };
  cierre: { titulo: string; texto: string; enlace?: Enlace };
}
