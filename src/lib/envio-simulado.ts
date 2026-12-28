// El servicio de envío en local. Solo lo importa astro.config.mjs: nunca llega a la web.
// Cuelga del proxy de «dev» y «preview» (su «bypass»), así que contesta siempre y devuelve req.url.
import type { IncomingMessage, ServerResponse } from 'node:http';
import { setTimeout as esperar } from 'node:timers/promises';
import { CAMPOS_TECNICOS, validar } from './formulario';
import { RUTA_SIMULADA } from './envio';

const LIMITE_BYTES = 20 * 1024;
const GUARDADAS = 50;
const RECIBIDO = '/mensaje-recibido';

/** En memoria: se pierden al parar el servidor. */
const aceptadas: Record<string, string>[] = [];

function contestar(res: ServerResponse, estado: number, tipo: string, cuerpo: string) {
  res.writeHead(estado, { 'Content-Type': `${tipo}; charset=utf-8`, 'Cache-Control': 'no-store' });
  res.end(cuerpo);
}

const json = (res: ServerResponse, estado: number, dato: unknown) =>
  contestar(res, estado, 'application/json', JSON.stringify(dato));

/** Éxito o fallo, como JSON o como lo vería alguien sin JavaScript. */
function resultado(req: IncomingMessage, res: ServerResponse, estado: number, vuelta = RECIBIDO) {
  const ok = estado === 200;
  if (req.headers.accept?.includes('application/json')) return json(res, estado, { ok });
  if (ok) {
    res.writeHead(303, { Location: vuelta });
    return res.end();
  }
  contestar(
    res,
    estado,
    'text/html',
    `<!doctype html><html lang="es"><meta charset="utf-8"><title>Envío simulado</title><p>El envío simulado no ha aceptado la petición (error ${estado}). Vuelve atrás para corregirla.</p></html>`,
  );
}

/** El cuerpo, o nada si pasa del límite. Se lee entero igualmente para poder contestar. */
async function leer(req: IncomingMessage): Promise<string | undefined> {
  const trozos: Buffer[] = [];
  let total = 0;
  for await (const trozo of req as AsyncIterable<Buffer>) {
    total += trozo.length;
    if (total <= LIMITE_BYTES) trozos.push(trozo);
  }
  return total > LIMITE_BYTES ? undefined : Buffer.concat(trozos).toString('utf8');
}

/** Solo una ruta propia: nunca se redirige fuera de la web. */
const rutaPropia = (ruta: string) => (/^\/[A-Za-z/-]*$/.test(ruta) && !ruta.includes('//') ? ruta : RECIBIDO);

async function recibir(req: IncomingMessage, res: ServerResponse) {
  const cuerpo = await leer(req);
  console.log('Envío simulado: petición recibida');
  if (cuerpo === undefined) return resultado(req, res, 413);

  const datos = Object.fromEntries(new URLSearchParams(cuerpo));
  if (datos[CAMPOS_TECNICOS.trampa] || Object.keys(validar(datos)).length > 0) return resultado(req, res, 422);

  // Dos correos para enseñar los casos sin tocar código.
  const email = datos.email?.trim();
  if (email === 'fallo@example.com') return resultado(req, res, 500);
  if (email === 'lento@example.com') await esperar(2000);

  aceptadas.push({ ...datos, recibido: new Date().toISOString() });
  if (aceptadas.length > GUARDADAS) aceptadas.shift();
  resultado(req, res, 200, rutaPropia(datos[CAMPOS_TECNICOS.retorno] ?? ''));
}

export async function envioSimulado(req: IncomingMessage, res?: ServerResponse): Promise<string> {
  const url = req.url ?? '/';
  // Sin respuesta es una conexión WebSocket: aquí no hay ninguna.
  if (!res) return url;
  try {
    const ruta = url.split('?')[0];
    if (req.method === 'POST' && ruta === RUTA_SIMULADA) await recibir(req, res);
    else if (req.method === 'GET' && ruta === `${RUTA_SIMULADA}s`) json(res, 200, aceptadas);
    else json(res, 404, { ok: false });
  } catch {
    // Sin detalles: el error podría traer datos de la petición.
    console.error('Envío simulado: no se ha podido atender la petición');
    if (!res.headersSent) json(res, 500, { ok: false });
    else res.end();
  }
  return url;
}
