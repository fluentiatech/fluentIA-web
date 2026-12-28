// La única lista de parejas de direcciones en los dos idiomas.
import type { Idioma } from './seo';

export const RUTAS = {
  inicio: { es: '/', en: '/en' },
  servicios: { es: '/servicios', en: '/en/services' },
  web: { es: '/capacidades/webs-y-experiencia-digital', en: '/en/services/websites' },
  automatizacion: { es: '/capacidades/automatizacion-y-atencion', en: '/en/services/automation' },
  ia: { es: '/capacidades/inteligencia-artificial', en: '/en/services/ai' },
  medida: { es: '/capacidades/software-e-integraciones', en: '/en/services/custom-software' },
  comoTrabajamos: { es: '/como-trabajamos', en: '/en/how-we-work' },
  diagnostico: { es: '/diagnostico', en: '/en/free-assessment' },
  contacto: { es: '/contacto', en: '/en/contact' },
  recibido: { es: '/mensaje-recibido', en: '/en/message-received' },
  nosotros: { es: '/nosotros', en: '/en/about' },
  soluciones: { es: '/soluciones', en: '/en/solutions' },
  comercio: { es: '/sectores/comercio-y-artesanos', en: '/en/sectors/shops-and-crafts' },
  industria: { es: '/sectores/industria', en: '/en/sectors/manufacturing' },
  citas: { es: '/sectores/negocios-con-cita', en: '/en/sectors/appointments' },
} as const satisfies Record<string, Record<Idioma, string>>;

export function parejaDe(ruta: string): Record<Idioma, string> | undefined {
  const pagina = ruta.replace(/[#?].*$/, '');
  return Object.values(RUTAS).find(({ es, en }) => es === pagina || en === pagina);
}

/** La misma página en el otro idioma o, si no existe, la portada de ese idioma. */
export function cambioDeIdioma(ruta: string, idioma: Idioma): { idioma: Idioma; ruta: string } {
  const otro: Idioma = idioma === 'es' ? 'en' : 'es';
  return { idioma: otro, ruta: (parejaDe(ruta) ?? RUTAS.inicio)[otro] };
}
