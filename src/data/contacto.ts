import type { Idioma } from '../lib/seo';

// Los publicados hoy en fluentiatech.es.
export const CORREO = 'diego.morales@fluentiatech.es';
export const TELEFONO = '697 947 595';
/** Con prefijo en inglés: quien lo lee puede llamar desde fuera. */
export const telefono = (idioma: Idioma) => (idioma === 'en' ? `+34 ${TELEFONO}` : TELEFONO);
const WHATSAPP = `34${TELEFONO.replaceAll(' ', '')}`;

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}
