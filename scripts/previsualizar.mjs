// «npm run preview»: la vista previa de Astro (con su envío simulado y su 404) más las redirecciones 301.
// Astro no deja añadir nada a la suya, así que se antepone a su servidor ya arrancado.
import { parseArgs } from 'node:util';
import { preview } from 'astro';
import { redireccion } from '../src/lib/redirecciones.ts';

const { values } = parseArgs({
  options: { outDir: { type: 'string', default: 'dist-local' }, port: { type: 'string' }, host: { type: 'string' } },
});
const { server } = await preview({
  outDir: values.outDir,
  server: { ...(values.port && { port: Number(values.port) }), ...(values.host && { host: values.host }) },
});

const [deAstro, ...otros] = server.listeners('request');
if (!deAstro || otros.length > 0) throw new Error('La vista previa de Astro ha cambiado: revisa scripts/previsualizar.mjs');

server.removeAllListeners('request');
server.on('request', (peticion, respuesta) => {
  const url = peticion.url ?? '/';
  const destino = redireccion(url);
  if (destino) {
    respuesta.writeHead(301, { Location: destino });
    respuesta.end();
    return;
  }
  // Con barra final Astro contesta con un aviso suyo en inglés: se pide algo que no existe y sale la 404 propia.
  const ruta = url.split('?')[0];
  if (ruta !== '/' && ruta.endsWith('/')) peticion.url = '/_no-existe';
  deAstro(peticion, respuesta);
});
