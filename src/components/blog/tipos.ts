import type { ImageMetadata } from 'astro';

export interface Resumen {
  ruta: string;
  pregunta?: string;
  titulo: string;
  descripcion: string;
  /** Tipo, fecha y lectura, en una línea. */
  firma: string;
  imagen: ImageMetadata;
  alt: string;
}
