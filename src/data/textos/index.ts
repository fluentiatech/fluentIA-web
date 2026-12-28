// Los textos de las páginas en los dos idiomas. El español fija la forma que cumple el inglés.
import type { Idioma } from '../../lib/seo';
import { en, fichas as fichasEn } from './en/en';
import { nosotros as nosotrosEn } from './en/nosotros';
import { preguntas as preguntasEn } from './en/preguntas';
import { citas as citasEn } from './en/sectores/citas';
import { comercio as comercioEn } from './en/sectores/comercio';
import { industria as industriaEn } from './en/sectores/industria';
import { textos as automatizacionEn } from './en/servicios/automatizacion';
import { textos as iaEn } from './en/servicios/ia';
import { textos as medidaEn } from './en/servicios/medida';
import { textos as webEn } from './en/servicios/web';
import { textos as solucionesEn } from './en/soluciones';
import { RUTAS } from '../../lib/rutas';
import { es, fichas } from './es';
import { enlaceTrayectoria, nosotros } from './nosotros';
import { preguntas } from './preguntas';
import { citas } from './sectores/citas';
import { comercio } from './sectores/comercio';
import { industria } from './sectores/industria';
import { textos as automatizacion } from './servicios/automatizacion';
import { textos as ia } from './servicios/ia';
import { articulo as articuloMedida, textos as medida } from './servicios/medida';
import { articulo as articuloWeb, textos as web } from './servicios/web';
import { enlaces as enlacesSoluciones, textos as soluciones } from './soluciones';
import type { EnlacesOpcionales } from './tipos';

export interface Textos {
  comun: typeof es;
  fichas: typeof fichas;
  web: typeof web;
  automatizacion: typeof automatizacion;
  ia: typeof ia;
  medida: typeof medida;
  preguntas: typeof preguntas;
  nosotros: typeof nosotros;
  soluciones: typeof soluciones;
  /** Los sectores que tienen inglés; asesorías solo está en español. */
  sectores: { comercio: typeof comercio; industria: typeof industria; citas: typeof citas };
  enlaces: EnlacesOpcionales;
}

const aSoluciones = (texto: string) => ({ texto, ruta: enlacesSoluciones.ruta });

export const TEXTOS: Record<Idioma, Textos> = {
  es: {
    comun: es,
    fichas,
    web,
    automatizacion,
    ia,
    medida,
    preguntas,
    nosotros,
    soluciones,
    sectores: { comercio, industria, citas },
    enlaces: {
      nosotros: enlaceTrayectoria,
      solucionesServicios: aSoluciones(enlacesSoluciones.servicios),
      solucionesAutomatizacion: aSoluciones(enlacesSoluciones.automatizacion),
      solucionesFicha: aSoluciones(enlacesSoluciones.ficha),
      articuloWeb,
      articuloMedida,
    },
  },
  en: {
    comun: en,
    fichas: fichasEn,
    web: webEn,
    automatizacion: automatizacionEn,
    ia: iaEn,
    medida: medidaEn,
    preguntas: preguntasEn,
    nosotros: nosotrosEn,
    soluciones: solucionesEn,
    sectores: { comercio: comercioEn, industria: industriaEn, citas: citasEn },
    // «docs/textos/en/comun-2.md». El blog no se traduce.
    enlaces: {
      nosotros: { texto: 'See my background', ruta: RUTAS.nosotros.en },
      solucionesServicios: { texto: 'Look through twelve specific problems', ruta: RUTAS.soluciones.en },
      solucionesAutomatizacion: { texto: 'Find your problem on the list', ruta: RUTAS.soluciones.en },
      solucionesFicha: { texto: 'See specific problems and how to solve them', ruta: RUTAS.soluciones.en },
    },
  },
};
