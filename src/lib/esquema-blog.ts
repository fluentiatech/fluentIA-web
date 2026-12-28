/** La cabecera de un artículo. Fuera de «content.config» para poder probarla. */
import { z } from 'astro/zod';

export const esquemaBlog = <Imagen extends z.ZodType>(image: () => Imagen) =>
  z.strictObject({
    titulo: z.string().min(1),
    /** La que encabeza el artículo en el índice; sin ella se usa el título. */
    pregunta: z.string().min(1).optional(),
    descripcion: z.string().min(1),
    /** Sin convertir: «z.coerce» daría 1970 por una fecha vacía. */
      fecha: z.date(),
    categoria: z.string().min(1),
    minutos: z.number().int().positive(),
    imagen: image(),
    alt: z.string().min(1),
    /** «Capacidades relacionadas»: el nombre y la página salen de «fichas» (es.ts). */
    servicios: z.array(z.enum(['web', 'automatizacion', 'ia', 'medida'])).min(1),
    dato: z
      .strictObject({
        valor: z.string().min(1),
        texto: z.string().min(1),
        fuente: z.strictObject({ nombre: z.string().min(1), url: z.url() }).optional(),
      })
      .optional(),
    /** Solo si el artículo no se cierra como los demás. */
    cierre: z.strictObject({ titulo: z.string().min(1), texto: z.string().min(1) }).optional(),
  });
