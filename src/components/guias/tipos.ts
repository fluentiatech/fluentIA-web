import type { ImageMetadata } from 'astro';

export interface Guia {
  ruta: string;
  titulo: string;
  /** El nombre de su pestaña. */
  corto: string;
  /** Lo que se cuenta de ella donde se enseña. */
  resumen: string;
  imagen: ImageMetadata;
}
