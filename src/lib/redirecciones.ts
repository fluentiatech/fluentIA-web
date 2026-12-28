// La única lista de direcciones antiguas (docs/mapa-paginas.md, ADR-001). La aplica «npm run preview» y de ella
// saldrá, al publicar, el fichero que pida el alojamiento. Sin importaciones: la lee Node tal cual.

export const REDIRECCIONES: Readonly<Record<string, string>> = {
  '/capacidades/formacion-en-ia': '/capacidades/inteligencia-artificial',
  '/guias/ia-soberana': '/guias/ia-rgpd-asesorias',
  '/blog/ia-soberana-pymes': '/guias/ia-rgpd-asesorias',
  '/blog/que-es-el-cloud-act': '/guias/ia-rgpd-asesorias',
  '/blog/rag-sharepoint-sql': '/capacidades/inteligencia-artificial',
  '/blog/caso-cd-teruel': '/blog',
  '/guias/': '/guias',
  '/fluentia': '/',
  '/sectores/clubes-y-deportistas': '/',
  '/servicios/webs': '/capacidades/webs-y-experiencia-digital',
  '/servicios/software': '/capacidades/software-e-integraciones',
  '/servicios/chatbots': '/capacidades/automatizacion-y-atencion',
  '/servicios/ia-soberana': '/expedienta',
  '/soberania': '/expedienta',
  '/capacidades/ia-y-datos': '/expedienta',
  '/capacidades/tecnologias-emergentes': '/soluciones',
  // Tienen a la vez fichero y carpeta: sin esto, con barra darían 404.
  '/en/': '/en',
  '/en/services/': '/en/services',
};

/**
 * A dónde manda una dirección pedida (ruta y parámetros), o nada si no es antigua. La ruta tiene que ser la
 * entera y escrita igual; el destino sale siempre de la lista y los parámetros se conservan.
 */
export function redireccion(url: string): string | undefined {
  const corte = url.indexOf('?');
  const ruta = corte < 0 ? url : url.slice(0, corte);
  if (!Object.hasOwn(REDIRECCIONES, ruta)) return undefined;
  return `${REDIRECCIONES[ruta]}${corte < 0 ? '' : url.slice(corte)}`;
}
