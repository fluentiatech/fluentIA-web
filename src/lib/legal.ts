/**
 * Lee los textos legales de docs/textos/ tal como están escritos: solo «Buscadores», «Titular» y «Textos» se
 * publican. Entiende el Markdown que usan esos ficheros y nada más: ante otra cosa, falla y dice en qué línea.
 */

export interface Trozo {
  tipo: 'texto' | 'fuerte' | 'hueco' | 'enlace';
  texto: string;
  href?: string;
}

export interface Fila {
  celdas: Trozo[][];
  /** Campo del formulario que declara la fila (lo comprueba HU-003). */
  campo?: string;
  tecnico?: string;
}

export type Bloque =
  | { tipo: 'parrafo'; trozos: Trozo[] }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'lista'; elementos: Trozo[][] }
  | { tipo: 'tabla'; nombre: string; columnas: string[]; filas: Fila[] }
  | { tipo: 'enlaces'; enlaces: { texto: string; ruta: string }[] };

export interface Apartado {
  id: string;
  titulo: string;
  bloques: Bloque[];
}

export interface TextoLegal {
  ruta: string;
  titulo: string;
  descripcion: string;
  titular: string;
  /** Un aviso arriba, si el texto lo lleva: «Borrador», por ejemplo. */
  rotulo?: string;
  cabecera: Bloque[];
  apartados: Apartado[];
}

type Declaradas = Map<string, Pick<Fila, 'campo' | 'tecnico'>>;

/* Huecos, negritas, correos y direcciones: con «https://», con «www.» o solo el dominio. La ruta no se come el punto final. */
const INLINE =
  /(\[PENDIENTE:[^\]]*\])|\*\*(.+?)\*\*|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|((?:(?:https?:\/\/|www\.)[\w-]+(?:\.[\w-]+)+|(?<![\w.-])(?:[\w-]+\.)+(?:es|com|org|net|eu)(?![\w-]))(?:[/?#](?:[^\s<>«»"'`()[\]]*[^\s<>«»"'`()[\].,;:!?])?)?)/g;

/** Lo que queda como texto llano no puede llevar signos de Markdown, tampoco «_cursiva_». */
function revisar(texto: string): string {
  if (/[`*[\]~\\]|^#|(?<![\p{L}\p{N}])_(?=\S)[^_]*\S_(?![\p{L}\p{N}])/u.test(texto)) {
    throw new Error(`Markdown no admitido: «${texto}»`);
  }
  return texto;
}

function trocear(linea: string): Trozo[] {
  const trozos: Trozo[] = [];
  let desde = 0;
  const llano = (hasta: number) => {
    if (hasta > desde) trozos.push({ tipo: 'texto', texto: revisar(linea.slice(desde, hasta)) });
  };

  for (const m of linea.matchAll(INLINE)) {
    llano(m.index);
    const [todo, hueco, fuerte, correo, web] = m;
    if (hueco) trozos.push({ tipo: 'hueco', texto: hueco });
    else if (fuerte) trozos.push({ tipo: 'fuerte', texto: revisar(fuerte) });
    else if (correo) trozos.push({ tipo: 'enlace', texto: correo, href: `mailto:${correo}` });
    else if (web) trozos.push({ tipo: 'enlace', texto: web, href: /^https?:/.test(web) ? web : `https://${web}` });
    desde = m.index + todo.length;
  }
  llano(linea.length);
  return trozos;
}

interface Linea {
  numero: number;
  texto: string;
}

/** Sitúa en su fichero y línea cualquier fallo de lo que hace `leer`. */
type Situar = <T>(linea: number, leer: () => T) => T;

const celdas = (linea: string) =>
  linea
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());

const esElemento = (linea: string) => linea.startsWith('- ');
const esFila = (linea: string) => linea.startsWith('|');

/** Lo que no se admite en ninguna línea publicada, aunque esté dentro de un hueco. */
function vetar(linea: string): void {
  const vetos: [RegExp, string][] = [
    [/<!--|-->/, 'comentario HTML'],
    [/<\/?[a-z!]/i, 'etiqueta HTML'],
    [/^\s/, 'línea sangrada'],
    [/^>/, 'cita'],
    [/^([-=_*]\s*){3,}$/, 'regla o subrayado de título'],
    [/^\d+[.)]\s/, 'lista numerada'],
    [/^[*+]\s/, 'viñeta que no es «- »'],
    [/^#(?!## )/, 'título que no es «### »'],
  ];
  const veto = vetos.find(([patron]) => patron.test(linea));
  if (veto) throw new Error(`Markdown no admitido (${veto[1]}): «${linea}»`);
}

function tabla(grupo: Linea[], nombre: string, declaradas: Declaradas, situar: Situar): Bloque {
  const [cabecera, separadora, ...resto] = grupo;
  if (!cabecera) throw new Error('Tabla vacía');
  const columnas = situar(cabecera.numero, () => celdas(cabecera.texto).map(revisar));

  const completa = ({ numero, texto }: Linea) =>
    situar(numero, () => {
      const fila = celdas(texto);
      if (!texto.endsWith('|') || fila.length !== columnas.length) {
        throw new Error(`La fila no tiene las ${columnas.length} celdas de la cabecera: «${texto}»`);
      }
      return fila;
    });
  completa(cabecera);
  situar((separadora ?? cabecera).numero, () => {
    if (!separadora || !completa(separadora).every((c) => /^:?-+:?$/.test(c))) {
      throw new Error('La tabla no tiene línea separadora bajo la cabecera');
    }
  });

  return {
    tipo: 'tabla',
    nombre,
    columnas,
    filas: resto.map((linea) => {
      const fila = completa(linea);
      return situar(linea.numero, () => ({ celdas: fila.map(trocear), ...declaradas.get(fila[0] ?? '') }));
    }),
  };
}

function enlaces(linea: string): Bloque {
  const encontrados = linea
    .replace(/^Enlaces?:/, '')
    .split(' · ')
    .map((parte) => {
      const m = /^\s*(.+?)\s*→\s*`(\/[^`]*)`\s*$/.exec(parte);
      if (!m?.[1] || !m[2]) throw new Error(`Markdown no admitido en un enlace: «${linea}»`);
      return { texto: revisar(m[1]), ruta: m[2] };
    });
  return { tipo: 'enlaces', enlaces: encontrados };
}

/** Un bloque: las líneas seguidas entre dos huecos en blanco. No se mezclan listas ni tablas con párrafos. */
function bloque(grupo: Linea[], nombre: string, declaradas: Declaradas, situar: Situar): Bloque {
  const primera = grupo[0]?.texto ?? '';
  const clase = (linea: string) => (esElemento(linea) ? 'lista' : esFila(linea) ? 'tabla' : 'párrafo');
  const intrusa = grupo.find((l) => clase(l.texto) !== clase(primera));
  if (intrusa) {
    situar(intrusa.numero, () => {
      throw new Error(`Falta una línea en blanco entre ${clase(primera)} y ${clase(intrusa.texto)}`);
    });
  }

  if (esFila(primera)) return tabla(grupo, nombre, declaradas, situar);
  if (esElemento(primera)) {
    return { tipo: 'lista', elementos: grupo.map((l) => situar(l.numero, () => trocear(l.texto.slice(2)))) };
  }

  return situar(grupo[0]?.numero ?? 0, (): Bloque => {
    const texto = grupo.map((l) => l.texto).join(' ');
    if (/^Enlaces?:/.test(texto)) return enlaces(texto);
    const solo = /^\*\*([^*]+)\*\*$/.exec(texto);
    if (solo?.[1]) return { tipo: 'subtitulo', texto: revisar(solo[1]) };
    return { tipo: 'parrafo', trozos: trocear(texto) };
  });
}

/** Qué fila de las tablas declara cada campo, según «Correspondencia con el formulario». */
function correspondencia(seccion: string): Declaradas {
  const declaradas: Declaradas = new Map();
  for (const linea of seccion.split('\n')) {
    const m = /^\|\s*(.+?)\s*\|\s*`data-(campo|tecnico)-declarado="([^"]+)"`\s*\|/.exec(linea);
    if (m?.[1] && m[3]) declaradas.set(m[1], { [m[2] === 'campo' ? 'campo' : 'tecnico']: m[3] });
  }
  return declaradas;
}

const ancla = (titulo: string) =>
  titulo
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** La cabecera y los apartados de «## Textos», leídos línea a línea. */
function publicado(lineas: string[], declaradas: Declaradas, situar: Situar) {
  const inicio = lineas.findIndex((l) => l.trimEnd() === '## Textos');
  if (inicio < 0) throw new Error('Falta la sección «Textos»');

  let cabecera: Bloque[] | undefined;
  const apartados: Apartado[] = [];
  const titulos = new Set<string>();
  let destino: Bloque[] | undefined;
  let nombre = '';
  let grupo: Linea[] = [];
  const cerrar = () => {
    if (grupo.length && destino) {
      const leido = bloque(grupo, nombre, declaradas, situar);
      // Una tabla se llama como el subtítulo que la precede o, si no lo tiene, como su apartado.
      if (leido.tipo === 'subtitulo') nombre = leido.texto;
      destino.push(leido);
    }
    grupo = [];
  };

  for (let i = inicio + 1; i < lineas.length && !lineas[i]?.startsWith('## '); i++) {
    const numero = i + 1;
    const texto = (lineas[i] ?? '').trimEnd();
    if (!texto) {
      cerrar();
      continue;
    }
    situar(numero, () => vetar(texto));
    if (texto.startsWith('### ')) {
      cerrar();
      const titulo = situar(numero, () => {
        const t = revisar(texto.slice(4).trim());
        if (/^(falta|fuente)(?!\p{L})/iu.test(t)) throw new Error(`«${t}» es una sección interna: va como «## »`);
        if (titulos.has(ancla(t))) throw new Error(`Apartado repetido: «${t}»`);
        titulos.add(ancla(t));
        return t;
      });
      nombre = titulo;
      destino = [];
      if (titulo === 'Cabecera') cabecera = destino;
      else apartados.push({ id: ancla(titulo), titulo, bloques: destino });
    } else {
      situar(numero, () => {
        if (!destino) throw new Error(`Texto fuera de un apartado «### »: «${texto}»`);
      });
      grupo.push({ numero, texto });
    }
  }
  cerrar();

  if (!cabecera) {
    situar(inicio + 1, () => {
      throw new Error('Falta el apartado «### Cabecera»');
    });
  }
  return { cabecera: cabecera ?? [], apartados };
}

export function leerTexto(markdown: string, fichero = 'texto legal'): TextoLegal {
  const fuente = markdown.replace(/\r\n/g, '\n');
  const situar: Situar = (linea, leer) => {
    try {
      return leer();
    } catch (error) {
      throw new Error(`${fichero}:${linea}: ${(error as Error).message}`);
    }
  };
  const dato = (patron: RegExp, nombre: string) => {
    const valor = patron.exec(fuente)?.[1]?.trim();
    if (!valor) throw new Error(`${fichero}: falta «${nombre}»`);
    return valor;
  };
  const correspondencias = fuente.split(/^## Correspondencia con el formulario$/m)[1]?.split(/^## /m)[0] ?? '';
  const declaradas = correspondencia(correspondencias);
  const { cabecera, apartados } = publicado(fuente.split('\n'), declaradas, situar);

  // Si una fila cambia de nombre, la declaración no puede perderse en silencio.
  const marcadas = apartados
    .flatMap((a) => a.bloques)
    .flatMap((b) => (b.tipo === 'tabla' ? b.filas : []))
    .filter((f) => f.campo ?? f.tecnico).length;
  if (marcadas !== declaradas.size) {
    throw new Error(`${fichero}: hay filas de «Correspondencia» que no están en las tablas`);
  }

  return {
    ruta: dato(/^# .*· `(\/[^`]+)`/m, 'ruta'),
    titulo: dato(/^- \*\*Título:\*\*(.+)$/m, 'Título'),
    descripcion: dato(/^- \*\*Descripción:\*\*(.+)$/m, 'Descripción'),
    titular: dato(/^\*\*Elegido:\*\*(.+)$/m, 'Titular'),
    rotulo: /^\*\*Rótulo que se publica arriba:\*\*(.+)$/m.exec(fuente)?.[1]?.trim(),
    cabecera,
    apartados,
  };
}
