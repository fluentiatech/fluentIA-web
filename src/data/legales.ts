/** Las páginas legales, en el orden en que se enlazan. El texto de cada una está en docs/textos/<slug>.md. */
export const LEGALES = [
  { slug: 'aviso-legal', enlace: 'Aviso legal' },
  { slug: 'privacidad', enlace: 'Privacidad' },
  { slug: 'cookies', enlace: 'Cookies' },
  { slug: 'terminos-de-uso', enlace: 'Términos de uso' },
] as const;

export type SlugLegal = (typeof LEGALES)[number]['slug'];
