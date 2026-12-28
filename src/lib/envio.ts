// A dónde se envía el formulario y a dónde vuelve. La compilación para publicar falla sin dirección real.
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { SITIO } from './seo';

const FORMSUBMIT = 'formsubmit.co';

export const RUTA_SIMULADA = '/_simulado/envio';

// «development» es «npm run dev» y «simulado», «npm run build:local». Vite reserva el nombre «local».
const esSimulado = (modo: string) => modo === 'development' || modo === 'simulado';

/** Por qué no vale como dirección de un servicio real, o nada si vale. */
function motivo(url: string): string | undefined {
  if (!url) return 'está vacía';
  if (!/^https:\/\//i.test(url) || !URL.canParse(url)) return 'no es una dirección https completa';
  const { username, password, hostname } = new URL(url);
  if (username || password) return 'lleva usuario o contraseña';
  const host = hostname.replace(/\.$/, '');
  // URL ya normaliza las IP escritas de otras formas. Las IPv6 van entre corchetes.
  if (host === 'localhost' || host.startsWith('[') || /^\d+(\.\d+){3}$/.test(host)) return 'apunta a este equipo o a una IP';
  if (/\.(local|localhost|test|example|invalid)$/.test(host)) return 'usa un dominio reservado para pruebas';
  if (!host.includes('.')) return 'el dominio no lleva punto';
  // Con la de «ajax», quien no tiene JavaScript vería el JSON en vez de la confirmación.
  if ((host === FORMSUBMIT || host.endsWith(`.${FORMSUBMIT}`)) && !/^https:\/\/formsubmit\.co\/(?!ajax$)[^/?#]+$/.test(url)) return 'la de FormSubmit es https://formsubmit.co/<destino>';
  return undefined;
}

export function direccionEnvio({ modo, url }: { modo: string; url: string | undefined }): string {
  if (esSimulado(modo)) return RUTA_SIMULADA;
  const direccion = url?.trim() ?? '';
  const fallo = motivo(direccion);
  if (fallo) {
    throw new Error(
      `No se puede compilar para publicar: falta PUBLIC_ENVIO_URL o no es válida (${fallo}). El formulario perdería las peticiones. Para ver la web en local usa «npm run build:local».`,
    );
  }
  return direccion;
}

/**
 * La dirección para el envío con JavaScript. FormSubmit contesta en JSON en «/ajax/<destino>» y con una página en
 * «/<destino>», que es la del envío normal.
 */
export function direccionAjax(accion: string): string {
  if (!URL.canParse(accion)) return accion;
  const url = new URL(accion);
  if (url.hostname !== FORMSUBMIT || url.pathname.startsWith('/ajax/')) return accion;
  url.pathname = `/ajax${url.pathname}`;
  return url.href;
}

/** Lo que FormSubmit lee para montar el correo. No son datos del visitante. Otro servicio, o el simulado, no lleva nada. */
export function ajustesServicio(accion: string): Record<string, string> {
  if (!URL.canParse(accion) || new URL(accion).hostname !== FORMSUBMIT) return {};
  return { _subject: 'Nueva petición desde fluentiatech.es', _template: 'table', _captcha: 'false' };
}

/** Si la salida es «dist/» o una carpeta de dentro. En Windows «DIST» es la misma carpeta. */
export function esCarpetaDePublicar(raiz: string, salida: string): boolean {
  return relative(raiz, salida)
    .split(/[\\/]/)
    .some((parte) => parte.toLowerCase() === 'dist');
}

/** La página de vuelta de un envío sin JavaScript. */
export function direccionRetorno({ modo, ruta }: { modo: string; ruta: string }): string {
  return esSimulado(modo) ? ruta : new URL(ruta, SITIO).href;
}

/** Para la compilación antes de escribir nada si el formulario no iba a entregar las peticiones. */
export function exigirEnvio(): AstroIntegration {
  return {
    name: 'exigir-envio',
    hooks: {
      'astro:config:setup': ({ config, updateConfig }) => {
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'exigir-envio',
                configResolved(vite) {
                  // Solo al compilar: «astro sync» y «astro check» usan el modo production.
                  if (vite.command !== 'build') return;
                  direccionEnvio({ modo: vite.mode, url: vite.env.PUBLIC_ENVIO_URL as string | undefined });
                  if (esSimulado(vite.mode) && esCarpetaDePublicar(fileURLToPath(config.root), fileURLToPath(config.outDir))) {
                    throw new Error('Una compilación con envío simulado no puede ir a dist/. Usa «npm run build:local».');
                  }
                },
              },
            ],
          },
        });
      },
    },
  };
}
