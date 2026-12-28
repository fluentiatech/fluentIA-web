/**
 * La forma que tienen que cumplir los textos de otro idioma: «typeof» de un texto español pide las
 * mismas claves y listas del mismo largo, con cualquier frase dentro.
 */
import type { TextosSector } from './sectores/tipos';

type Fijas = 'id' | 'servicio' | 'estado'; // Las claves con las que decide el código conservan su valor.

type Ancho<T, Clave = never, F = Fijas> = T extends string
  ? Clave extends F
    ? T
    : string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly unknown[]
        ? { -readonly [P in keyof T]: Ancho<T[P], Clave, F> }
        : T extends object
          ? { -readonly [P in keyof T]: Ancho<T[P], P, F> }
          : T;

export const textosDe = <const T>(textos: T) => textos as Ancho<T>;

/** Como «textosDe», para los sectores, que además deciden con estas claves. */
type DeSector = Fijas | 'tipo' | 'tambien' | 'modulo' | 'resuelve' | 'ver';
export const sectorDe = <const T extends TextosSector>(textos: T) => textos as Ancho<T, never, DeSector>;

/** Una lista que puede tener otro largo en cada idioma: los cortes de línea y los enlaces. */
export const libre = <T>(lista: T[]) => lista;
