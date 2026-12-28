/**
 * El estado de la máquina de la portada a partir de la posición del scroll. Sin acceso a la página.
 * Los números de las piezas salen de piezas.json; los tramos, de «Del scroll al estado» y «Cámara» del diseño.
 */
import { carteles, hoja, piezas, separacion, sobre as sobreDatos, montada, engranaje } from '../../docs/designs/HU-001-hero/piezas.json';

/** 600 px de alto, también en em: con la letra grande los textos no caben en la franja y la portada va seguida. */
export const MODO_SCROLL = '(prefers-reduced-motion: no-preference) and (scripting: enabled) and (min-height: 600px) and (min-height: 37.5em)';

/** px; inicioPasos es el borde superior de div.pasos en la página y amplio, el corte de 900 px del CSS. */
export interface Medidas {
  ancho: number;
  alto: number;
  cabecera: number;
  franja: number;
  escena: number;
  margen: number;
  inicioPasos: number;
  amplio: boolean;
}

/** Esquina superior izquierda, en unidades de piezas.json. */
export interface Pieza {
  x: number;
  y: number;
  giro?: number;
  opacidad?: number;
  recorte?: boolean;
}

export const PASOS = ['arranque', 'web', 'automatizacion', 'ia', 'medida', 'entra', 'hecho'] as const;

export interface Estado {
  t: number[];
  e: number;
  progreso: number;
  paso: (typeof PASOS)[number];
  /** La unidad (0, 0) cae en (x, y) de la escena, a z px por unidad. */
  camara: { x: number; y: number; z: number };
  piezas: Record<string, Pieza>;
  sobre: 'fuera' | 'entrando' | 'dentro';
  hojas: number;
}

const MODULOS = ['entrada', 'rueda', 'lente', 'rodillos', 'salida'] as const;
/** Parte del tramo en la que el módulo termina de llegar: antes de que su hoja se asiente. */
const LLEGADA = 0.75;
/** Golpe del enganche, en unidades, y lo que dura. */
const GOLPE = 5;
const DURA_GOLPE = 0.2;

const limitar = (v: number) => Math.min(1, Math.max(0, v));
/** Avance de v entre a y b, de 0 a 1. */
const tramo = (v: number, a: number, b: number) => limitar((v - a) / (b - a));
const suave = (v: number) => v * v * (3 - 2 * v);
const mezcla = (a: number, b: number, u: number) => a + (b - a) * u;

/** Arranca despacio, llega rápido y se para. */
export const enganche = (f: number) => limitar(f / LLEGADA) ** 2;

/** Punto de la máquina (px, py), punto de la escena donde cae (sx, sy) y zoom. */
type Toma = [px: number, py: number, sx: number, sy: number, z: number];

const centro = (p: { x: number; y: number; ancho: number; alto: number }) => [p.x + p.ancho / 2, p.y + p.alto / 2] as const;

function tomas(m: Medidas) {
  const { ancho, escena: E } = m;
  const R = piezas.rueda.alto;
  const medio = [ancho / 2, E / 2] as const;
  const cartel = carteles['arranque-1931'].lienzo[2];
  const inicio: Toma = m.amplio
    ? [0, 0, 0.6 * m.margen, 30, Math.max((0.92 * E) / R, Math.min(ancho / cartel, (1.15 * E) / R))]
    : [0, 0, 14, 22, E / (piezas.entrada.alto + 50)];
  const cerca = E / ((m.amplio ? 1.02 : 1.05) * R);
  const modulos = MODULOS.slice(0, 4).map((n): Toma => [...centro(piezas[n]), ...medio, cerca]);
  const entera: Toma = [
    montada.ancho / 2,
    montada.alto / 2,
    ...medio,
    Math.min((ancho - (m.amplio ? 80 : 14)) / montada.ancho, (0.96 * E) / montada.alto),
  ];
  const montaje: Toma = m.amplio
    ? [montada.ancho / 2 - 60, montada.alto / 2, ...medio, E / (0.98 * montada.alto)]
    : [...centro(piezas.salida), ...medio, cerca];
  const boca: Toma = [piezas.entrada.x, piezas.entrada.y + piezas.entrada.alto / 2, 0.42 * ancho, E / 2, cerca];
  return { porModulo: [inicio, ...modulos, montaje], montaje, entera, boca };
}

export function zoomMaximo(m: Medidas): number {
  const { porModulo, entera, boca } = tomas(m);
  return Math.max(...[...porModulo, entera, boca].map((t) => t[4]));
}

function camara(m: Medidas, e: number, t5: number, t6: number): Estado['camara'] {
  const { porModulo, montaje, entera, boca } = tomas(m);
  let a = montaje;
  let b = entera;
  let u: number;
  if (e < 5) {
    const n = Math.floor(e);
    a = porModulo[n];
    b = porModulo[n + 1];
    u = tramo(e - n, 0, 0.8);
  } else if (m.amplio) {
    u = tramo(t6, 0, 0.35);
  } else if (t6 > 0.15) {
    // Móvil: del primer plano de la boca a la máquina entera, para ver salir las hojas.
    a = boca;
    u = tramo(t6, 0.15, 0.5);
  } else if (t5 > 0.55) {
    // Móvil: vuelve a la boca pasando por la máquina entera, sin barrido rápido.
    a = entera;
    b = boca;
    u = tramo(t5, 0.55, 0.8);
  } else {
    u = tramo(t5, 0.35, 0.55);
  }
  const s = suave(u);
  const [px, py, sx, sy, z] = a.map((v, i) => mezcla(v, b[i], s)) as Toma;
  return { x: sx - px * z, y: sy - py * z, z };
}

/** Punto de una línea quebrada, recorrida a velocidad constante. */
function quebrada(puntos: number[][], u: number) {
  const largos = puntos.slice(1).map((p, i) => Math.hypot(p[0] - puntos[i][0], p[1] - puntos[i][1]));
  let resto = u * largos.reduce((s, l) => s + l, 0);
  let i = 0;
  while (i < largos.length - 1 && resto > largos[i]) resto -= largos[i++];
  const v = limitar(resto / largos[i]);
  return [mezcla(puntos[i][0], puntos[i + 1][0], v), mezcla(puntos[i][1], puntos[i + 1][1], v)] as const;
}

export function estado(scroll: number, m: Medidas): Estado {
  // Separación entre hojas; nunca menor que la franja, o la siguiente asomaría por detrás de la barra de móvil.
  const p = Math.max(0.48 * m.alto, m.franja);
  const t = [1, 2, 3, 4, 5, 6].map((i) =>
    limitar((scroll + m.alto - (m.inicioPasos + (i - 1) * p)) / (0.9 * (i === 6 ? 0.52 * m.alto : p))),
  );
  const [, , t3, , t5, t6] = t as [number, number, number, number, number, number];
  const e = t[0] + t[1] + t[2] + t[3] + limitar(t5 / 0.35);
  const n = Math.floor(e);
  const f = e - n;
  const eCurva = n + enganche(f);

  // El golpe: lo ya montado cede un poco cuando llega el módulo y vuelve.
  const golpe = n >= 1 && n <= 4 && f > LLEGADA && f < LLEGADA + DURA_GOLPE ? GOLPE * Math.sin((Math.PI * (f - LLEGADA)) / DURA_GOLPE) : 0;
  const [sepX, sepY] = separacion as [number, number];
  const largo = Math.hypot(sepX, sepY);
  const desplazado = MODULOS.map((_, j) => {
    const k = Math.max(0, j + 1 - eCurva) - Math.max(0, 1 - eCurva) - (j <= n ? golpe / largo : 0);
    return [sepX * k, sepY * k] as const;
  });
  const res: Record<string, Pieza> = {};
  const pon = (nombre: string, x: number, y: number, modulo: number, extra: Partial<Pieza> = {}) => {
    res[nombre] = { x: x + desplazado[modulo][0], y: y + desplazado[modulo][1], ...extra };
  };

  MODULOS.forEach((nombre, j) => pon(nombre, piezas[nombre].x, piezas[nombre].y, j));
  const giro = 240 * (Math.max(0, e - 1) + t6);
  const [cx, cy] = engranaje.canto.desplazamiento as [number, number];
  pon('engranaje', piezas.engranaje.x, piezas.engranaje.y, 1, { giro });
  pon('engranaje-canto', piezas.engranaje.x + cx, piezas.engranaje.y + cy, 1, { giro });
  const luz = piezas['lente-encendida'];
  pon('lente-encendida', luz.x, luz.y, 2, { opacidad: tramo(t3, 0.7, 1) });

  // El sobre: de la tapa a la boca y adentro. En móvil espera a que la cámara vuelva.
  const salto = m.amplio ? tramo(t5, 0.35, 0.6) : tramo(t5, 0.65, 0.85);
  const entra = m.amplio ? tramo(t5, 0.6, 1) : tramo(t5 + t6, 0.85, 1.15);
  const pos = sobreDatos.posiciones;
  if (entra > 0) {
    const [x, y] = quebrada([pos.antesBoca, pos.asomando, pos.medio, pos.dentro], entra);
    pon('sobre', x, y, 0, { recorte: true });
  } else {
    const u = suave(salto);
    // Sale de la tapa con un pequeño vuelo en arco.
    const vuelo = 46 * Math.sin(Math.PI * u);
    pon('sobre', mezcla(pos.reposo[0], pos.antesBoca[0], u), mezcla(pos.reposo[1], pos.antesBoca[1], u) - vuelo, 0);
  }

  const salidas = m.amplio ? [0.2, 0.35, 0.5] : [0.35, 0.5, 0.65];
  const largoHoja = m.amplio ? 0.3 : 0.25;
  const [ix, iy] = hoja.inicio as [number, number];
  let hojas = 0;
  salidas.forEach((desde, k) => {
    const h = tramo(t6, desde, desde + largoHoja);
    if (h === 1) hojas++;
    const [x, y] = hoja.finales[k] as [number, number];
    pon(`hoja-${k + 1}`, mezcla(ix, x, suave(h)), mezcla(iy, y, suave(h)), 4, { opacidad: h > 0 ? 1 : 0, recorte: true });
  });

  let paso = 0;
  t.forEach((v, i) => {
    if (v > 0.5) paso = i + 1;
  });

  return {
    t,
    e,
    progreso: t.reduce((s, v) => s + v, 0) / 6,
    paso: PASOS[paso],
    camara: camara(m, e, t5, t6),
    piezas: res,
    sobre: entra === 1 ? 'dentro' : salto > 0 ? 'entrando' : 'fuera',
    hojas,
  };
}

export function elegirJuego(ancho: number, zoom: number, densidad: number): 'm' | 'g' {
  return ancho < 900 || zoom * densidad <= 1.75 ? 'm' : 'g';
}
