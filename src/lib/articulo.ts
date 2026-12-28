/**
 * Lo que la plantilla de artículo hace con el HTML que sale del Markdown del propio repositorio: nunca con HTML ajeno.
 */
export interface Tramo {
  id: string;
  /** HTML del interior del h2. */
  titulo: string;
  cuerpo: string;
}

/** Cada h2 con lo que le sigue, para ponerlo al margen de su texto. Lo anterior al primero es la entrada. */
export function partirEnTramos(html: string): { entrada: string; tramos: Tramo[] } {
  const [entrada = '', ...resto] = html.split(/(?=<h2[ >])/);
  return {
    entrada: entrada.trim(),
    tramos: resto.map((trozo) => {
      const [completo = '', id = '', titulo = ''] = /^<h2(?: id="([^"]*)")?>([\s\S]*?)<\/h2>/.exec(trozo) ?? [];
      return { id, titulo, cuerpo: trozo.slice(completo.length).trim() };
    }),
  };
}

export const contarPalabras = (html: string) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

/**
 * En móvil las filas se apilan: cada celda dice de qué columna es. Apiladas ya no se pintan como tabla, así que los
 * papeles van escritos para quien las lee con un lector de pantalla.
 */
export function etiquetarTablas(html: string): string {
  return html.replace(/<table>[\s\S]*?<\/table>/g, (tabla) => {
    const columnas = [...tabla.matchAll(/<th(?: [^>]*)?>([\s\S]*?)<\/th>/g)].map(([, th = '']) =>
      th.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'),
    );
    return tabla
      .replace('<table>', '<table role="table">')
      .replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">')
      .replace(/<tr>[\s\S]*?<\/tr>/g, (fila) => {
        let i = 0;
        return fila
          .replace('<tr>', '<tr role="row">')
          .replace(/<td(?=[ >])/g, () => `<td role="cell" data-columna="${columnas[i++] ?? ''}"`);
      })
      .replace(/<th(?=[ >])/g, '<th role="columnheader"');
  });
}

export const fechaLarga = (fecha: Date) =>
  new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(fecha);

/** Del más nuevo al más antiguo. */
export const porFecha = (a: { data: { fecha: Date } }, b: { data: { fecha: Date } }) => b.data.fecha.getTime() - a.data.fecha.getTime();

/** La línea de tipo, fecha y lectura. */
export const firma = (data: { categoria: string; fecha: Date; minutos: number }, lectura: string) =>
  `${data.categoria}, ${fechaLarga(data.fecha)}. ${data.minutos} ${lectura}.`;

/** Los que van detrás en la lista, dando la vuelta: así de todos cuelga algún enlace. */
export function siguientes<T extends { id: string }>(lista: T[], id: string, cuantos = 3): T[] {
  const i = lista.findIndex((x) => x.id === id);
  return [...lista.slice(i + 1), ...lista.slice(0, i)].slice(0, cuantos);
}
