/** La cabecera de una guía, aparte de la del blog: ni fecha (pendiente), ni tipo, ni dato. */
import { z } from 'astro/zod';

export const esquemaGuia = <Imagen extends z.ZodType>(image: () => Imagen) =>
  z.strictObject({
    titulo: z.string().min(1),
    /** El título para buscadores, que no es el titular. */
    buscador: z.string().min(1),
    descripcion: z.string().min(1),
    entradilla: z.string().min(1),
    /** El nombre de la pestaña y del último paso de la ruta. */
    corto: z.string().min(1),
    /** Lo que se cuenta de ella en el índice. */
    resumen: z.string().min(1),
    orden: z.number().int().positive(),
    minutos: z.number().int().positive(),
    imagen: image(),
    /** Si trae preguntas que plantear en la demo: cambia el cierre. */
    preguntas: z.boolean(),
  });
