/** Lleva a la página el estado de src/lib/maquina.ts. Solo escribe transform, opacity y los ganchos. */
import { elegirJuego, enganche, estado, MODO_SCROLL, PASOS, zoomMaximo, type Estado, type Medidas, type Pieza } from '../lib/maquina';
import { engranaje, sobre, hoja } from '../../docs/designs/HU-001-hero/piezas.json';

const MODULOS = ['entrada', 'rueda', 'lente', 'rodillos', 'salida'];
const [ma, mb, mc, md] = engranaje.matriz;
const MATRIZ = `matrix(${ma},${mb},${mc},${md},0,0)`;
/** Las piezas que tardan más se dan por perdidas. */
const PLAZO = 8000;
const GANCHOS = ['progreso', 'enganchadas', 'paso', 'sobre', 'hojas'];

export function iniciarMaquina(seccion: HTMLElement): () => void {
  const consulta = matchMedia(MODO_SCROLL);
  let parar: (() => void) | undefined;
  const cambiar = () => {
    parar?.();
    parar = undefined;
    if (consulta.matches) {
      parar = animar(seccion);
    } else {
      seccion.dataset.modo = 'fijo';
      seccion.dataset.secuencia = 'omitida';
    }
  };
  consulta.addEventListener('change', cambiar);
  cambiar();
  return () => {
    consulta.removeEventListener('change', cambiar);
    parar?.();
  };
}

function animar(seccion: HTMLElement): () => void {
  // Todo lo pinta HeroMaquina.astro. Sin avisos propios: la portada no pasa de 4 KB de script.
  const una = <T extends HTMLElement>(s: string) => seccion.querySelector(s) as T;
  const escena = una('.escena');
  const inicio = una('.inicio');
  const pasos = una('.pasos');
  const lienzo = una('.camara');
  const cartel = una('[data-maquina-imagen]');
  const plantilla = una<HTMLTemplateElement>('template[data-maquina-piezas]');
  const filas = [...seccion.querySelectorAll<HTMLElement>('[data-avance]')];
  const amplio = matchMedia('(min-width: 900px)');
  const corte = new AbortController();
  const imagenes = new Map<string, HTMLImageElement>();
  let medidas: Medidas;
  let zoom = 1;
  let cuadro = 0;

  seccion.dataset.modo = 'scroll';
  const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  seccion.dataset.secuencia = ahorro ? 'omitida' : 'pendiente';

  function medir() {
    const caja = escena.getBoundingClientRect();
    const cabecera = parseFloat(getComputedStyle(escena).top) || 0;
    const franja = inicio.getBoundingClientRect().height;
    medidas = {
      ancho: caja.width,
      escena: caja.height,
      cabecera,
      franja,
      alto: caja.height + franja + cabecera,
      margen: parseFloat(getComputedStyle(inicio).paddingLeft),
      inicioPasos: pasos.getBoundingClientRect().top + scrollY,
      amplio: amplio.matches,
    };
    // Las piezas se maquetan al zoom mayor: la cámara solo reduce y no se emborronan.
    zoom = zoomMaximo(medidas);
    for (const img of imagenes.values()) {
      // El atributo, en unidades; «img.width» daría el tamaño ya escalado.
      img.style.width = `${Number(img.getAttribute('width')) * zoom}px`;
      img.style.height = `${Number(img.getAttribute('height')) * zoom}px`;
    }
  }

  function colocar(img: HTMLImageElement, nombre: string, p: Pieza) {
    let t = `translate3d(${p.x * zoom}px,${p.y * zoom}px,0)`;
    if (p.giro !== undefined) t += ` ${MATRIZ} rotate(${p.giro}deg)`;
    img.style.transform = t;
    if (p.opacidad !== undefined) img.style.opacity = String(p.opacidad);
    if (p.recorte !== undefined) {
      // El recorte está en unidades de la máquina: se pasa a las de la imagen y sigue a su módulo.
      const esSobre = nombre === 'sobre';
      const puntos = (esSobre ? sobre.recorte : hoja.recorte) as [number, number][];
      const modulo = esSobre ? 'entrada' : 'salida';
      const base = imagenes.get(modulo)?.dataset ?? {};
      const dx = Number(base.dx);
      const dy = Number(base.dy);
      img.style.clipPath = `polygon(${puntos.map(([x, y]) => `${(x + dx - p.x) * zoom}px ${(y + dy - p.y) * zoom}px`).join(',')})`;
    } else if (nombre === 'sobre') {
      img.style.clipPath = '';
    }
  }

  function pintarPiezas(s: Estado) {
    const { x, y, z } = s.camara;
    lienzo.style.transform = `translate3d(${x}px,${y}px,0) scale(${z / zoom})`;
    // Primero cuánto se ha movido cada módulo con recorte: el sobre y las hojas lo siguen.
    for (const nombre of ['entrada', 'salida']) {
      const img = imagenes.get(nombre);
      if (!img) continue;
      img.dataset.dx = String(s.piezas[nombre].x - Number(img.dataset.x));
      img.dataset.dy = String(s.piezas[nombre].y - Number(img.dataset.y));
    }
    for (const [nombre, img] of imagenes) {
      colocar(img, nombre, s.piezas[nombre]);
      const j = MODULOS.indexOf(nombre);
      if (j >= 0) img.dataset.enganchada = String(Math.floor(s.e) > j);
    }
  }

  function pintar() {
    cuadro = 0;
    const s = estado(scrollY, medidas);
    const d = seccion.dataset;
    d.progreso = s.progreso.toFixed(3);
    d.enganchadas = String(Math.floor(s.e));
    d.paso = s.paso;
    d.sobre = s.sobre;
    d.hojas = String(s.hojas);
    const activa = PASOS.indexOf(s.paso) - 1;
    filas.forEach((fila, i) => {
      fila.dataset.avance = i === activa ? 'activo' : i < activa ? 'enganchado' : 'pendiente';
      fila.style.transform = `translateX(${(1 - enganche(s.t[i])) * 16}px)`;
    });
    if (imagenes.size) pintarPiezas(s);
  }

  const pedir = () => {
    cuadro ||= requestAnimationFrame(pintar);
  };
  const remedir = () => {
    if (corte.signal.aborted) return;
    medir();
    pintar();
  };

  async function cargar() {
    if (ahorro || corte.signal.aborted) return;
    seccion.dataset.secuencia = 'cargando';
    const juego = elegirJuego(innerWidth, zoom, devicePixelRatio);
    const piezas = document.importNode(plantilla.content, true);
    const lista = [...piezas.querySelectorAll('img')];
    let plazo = 0;
    try {
      await Promise.race([
        Promise.all(
          lista.map((img) => {
            img.src = img.dataset[juego] ?? '';
            return img.decode();
          }),
        ),
        new Promise((_, mal) => (plazo = window.setTimeout(mal, PLAZO))),
      ]);
    } catch {
      if (!corte.signal.aborted) seccion.dataset.secuencia = 'fallo';
      return;
    } finally {
      clearTimeout(plazo);
    }
    if (corte.signal.aborted) return;
    const origen = estado(Number.MAX_SAFE_INTEGER, medidas).piezas;
    for (const img of lista) {
      const nombre = img.dataset.pieza ?? '';
      // La posición montada de los módulos con recorte, para saber cuánto se han apartado.
      img.dataset.x = String(origen[nombre].x);
      img.dataset.y = String(origen[nombre].y);
      imagenes.set(nombre, img);
    }
    lienzo.append(piezas);
    // En el mismo fotograma: entran las piezas colocadas y se apaga el cartel (conserva su texto alternativo).
    remedir();
    cartel.style.opacity = '0';
    seccion.dataset.secuencia = 'lista';
  }

  const esperar = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(() => void cargar(), { timeout: 1500 });
    else setTimeout(() => void cargar(), 200);
  };

  const signal = corte.signal;
  addEventListener('scroll', pedir, { passive: true, signal });
  addEventListener('pageshow', remedir, { signal });
  const vigia = new ResizeObserver(remedir);
  vigia.observe(seccion);
  vigia.observe(escena);
  void document.fonts.ready.then(remedir);
  remedir();
  if (document.readyState === 'complete') esperar();
  else addEventListener('load', esperar, { once: true, signal });

  return () => {
    corte.abort();
    vigia.disconnect();
    cancelAnimationFrame(cuadro);
    lienzo.replaceChildren();
    lienzo.style.transform = '';
    cartel.style.opacity = '';
    for (const fila of filas) {
      fila.dataset.avance = 'pendiente';
      fila.style.transform = '';
    }
    for (const g of GANCHOS) seccion.removeAttribute(`data-${g}`);
  };
}
