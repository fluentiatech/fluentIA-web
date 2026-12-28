// docs/textos/404.md, tal cual. En inglés, con el apóstrofo tipográfico.
import { RUTAS } from '../../lib/rutas';

export const noEncontrada = {
  titulo: 'Página no encontrada | fluentIA',
  descripcion:
    'La dirección que has abierto no existe en la web de fluentIA. Desde aquí puedes ir a la portada o escribirnos.',
  es: {
    titular: 'No encontramos esta página',
    texto:
      'Puede que la dirección haya cambiado o que tenga una errata. Vuelve a la portada o escríbenos.',
    portada: 'Ir a la portada',
    contacto: 'Escríbenos',
  },
  en: {
    titular: 'We can’t find this page',
    texto:
      'The address may have changed, or it may contain a typo. Go back to the home page, or write to us.',
    portada: 'Go to the home page',
    contacto: 'Contact us',
  },
  // Cada bloque sale a las páginas de su idioma.
  rutas: {
    es: { portada: RUTAS.inicio.es, contacto: RUTAS.contacto.es },
    en: { portada: RUTAS.inicio.en, contacto: RUTAS.contacto.en },
  },
};
