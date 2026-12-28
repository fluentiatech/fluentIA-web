import { CORREO, TELEFONO } from '../data/contacto';
import { parejaDe } from './rutas';

// Canónica con www.
export const SITIO = 'https://www.fluentiatech.es';

export type Idioma = 'es' | 'en';

export interface DatosPagina {
  titulo: string;
  descripcion: string;
  ruta: string;
  idioma?: Idioma;
  imagen?: string;
  /** «false» en las páginas que no deben salir en buscadores. */
  indexar?: boolean;
  /** Solo en los artículos: se anuncian como tales y llevan sus datos estructurados. */
  articulo?: DatosArticulo;
}

export interface DatosArticulo {
  titular: string;
  publicado: Date;
  seccion: string;
  minutos: number;
  palabras: number;
  /** La de compartir, que es la «imagen» de la página. */
  imagen: { ancho: number; alto: number; alt: string };
  autor?: { nombre: string; texto: string; url: string };
  logo: string;
}

export interface Metadatos {
  titulo: string;
  descripcion: string;
  canonical: string;
  idioma: Idioma;
  ogLocale: string;
  imagen: string;
  indexar: boolean;
  /** La pareja en los dos idiomas, con «x-default» en español. Vacía sin pareja o sin indexar. */
  alternativas: { idioma: Idioma | 'x-default'; href: string }[];
  articulo?: { publicado: string; seccion: string; imagen: DatosArticulo['imagen']; datos: Record<string, unknown> };
}

const ORGANIZACION = { '@type': 'Organization', '@id': `${SITIO}/#organizacion`, name: 'fluentIA', url: `${SITIO}/` };

/**
 * Los datos estructurados de la organización, en la portada. Sin año de inicio, certificaciones, razón social ni
 * nada sin confirmar.
 */
export function datosOrganizacion({ descripcion, logo }: { descripcion: string; logo: string }) {
  return {
    '@context': 'https://schema.org',
    ...ORGANIZACION,
    description: descripcion,
    logo: new URL(logo, SITIO).href,
    email: CORREO,
    telephone: `+34${TELEFONO.replaceAll(' ', '')}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Albacete', addressCountry: 'ES' },
    areaServed: { '@type': 'Country', name: 'España' },
    founder: { '@type': 'Person', name: 'Diego Morales' },
  };
}

const LOCALES: Record<Idioma, string> = { es: 'es_ES', en: 'en_GB' };

/** Metadatos de una página. Lanza un error (y para la compilación) si falta alguno. */
export function metadatos({ titulo, descripcion, ruta, idioma = 'es', imagen = '/og.png', indexar = true, articulo }: DatosPagina): Metadatos {
  const fallo = (motivo: string) => new Error(`Metadatos de la página «${ruta}»: ${motivo}`);

  if (!ruta?.startsWith('/')) throw fallo('la ruta tiene que empezar por «/»');
  if (ruta !== '/' && ruta.endsWith('/')) throw fallo('la ruta no puede terminar en barra');
  if (!titulo?.trim()) throw fallo('falta el título');
  if (!descripcion?.trim()) throw fallo('falta la descripción');
  if (!imagen.trim()) throw fallo('falta la imagen');
  // Exacta o con barra: «/entrega» no es una página inglesa.
  if ((ruta === '/en' || ruta.startsWith('/en/')) !== (idioma === 'en')) throw fallo('el idioma no casa con la dirección');

  const pareja = indexar ? parejaDe(ruta) : undefined;
  const direccion = (destino: string) => new URL(destino, SITIO).href;

  const m: Metadatos = {
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    canonical: new URL(ruta, SITIO).href,
    idioma,
    ogLocale: LOCALES[idioma],
    imagen: new URL(imagen, SITIO).href,
    indexar,
    alternativas: pareja
      ? [
          { idioma: 'es', href: direccion(pareja.es) },
          { idioma: 'en', href: direccion(pareja.en) },
          { idioma: 'x-default', href: direccion(pareja.es) },
        ]
      : [],
  };
  if (articulo) m.articulo = deArticulo(articulo, m);
  return m;
}

function deArticulo(a: DatosArticulo, pagina: Metadatos): NonNullable<Metadatos['articulo']> {
  // Solo se sabe el día: ni hora inventada ni fecha de modificación.
  const publicado = a.publicado.toISOString().slice(0, 10);
  return {
    publicado,
    seccion: a.seccion,
    imagen: a.imagen,
    datos: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${pagina.canonical}#article`,
      headline: a.titular,
      description: pagina.descripcion,
      image: { '@type': 'ImageObject', url: pagina.imagen, width: a.imagen.ancho, height: a.imagen.alto },
      datePublished: publicado,
      inLanguage: 'es-ES',
      articleSection: a.seccion,
      wordCount: a.palabras,
      timeRequired: `PT${a.minutos}M`,
      ...(a.autor && { author: { '@type': 'Person', name: a.autor.nombre, description: a.autor.texto, url: a.autor.url } }),
      publisher: { ...ORGANIZACION, logo: { '@type': 'ImageObject', url: new URL(a.logo, SITIO).href } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pagina.canonical },
      isPartOf: { '@type': 'Blog', '@id': `${SITIO}/blog#blog`, name: 'Blog de fluentIA' },
    },
  };
}

/**
 * Si el enlace del menú es la página que se está viendo. Compilada con «format: 'file'», la ruta acaba en «.html».
 * Un enlace que baja a una banda («/#metodo») no es una página.
 */
export function esPaginaActual(pathname: string, ruta: string): boolean {
  const pagina = pathname.replace(/\.html$/, '').replace(/(\/index)?\/?$/, '') || '/';
  return pagina === ruta;
}

/** Lo que anuncia una entrada del menú: la página que se está viendo, la sección en la que se está o nada. */
export function marcaEnMenu(pathname: string, ruta: string, seccion?: string): 'page' | 'true' | undefined {
  if (esPaginaActual(pathname, ruta)) return 'page';
  return seccion && pathname.startsWith(seccion) ? 'true' : undefined;
}
