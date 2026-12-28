// Reglas puras del formulario. Las usan el navegador y el envío simulado.
export type Campo = 'nombre' | 'email' | 'necesidad' | 'mensaje' | 'privacidad';
export type CodigoError = 'obligatorio' | 'formato' | 'largo';

/** Los datos del visitante, en el orden de la página. */
export const CAMPOS: readonly Campo[] = ['necesidad', 'nombre', 'email', 'mensaje', 'privacidad'];

/** Los name de lo que escribe la página. «_next» y «_honey» son los de FormSubmit. */
export const CAMPOS_TECNICOS = {
  peticion: 'peticion',
  idioma: 'idioma',
  retorno: '_next',
  trampa: '_honey',
} as const;

export const LIMITES = { nombre: 120, email: 254, necesidad: 80, mensaje: 2000 } as const;

/** El mismo para validar y para el atributo pattern, que ya lo ancla por los dos lados. */
export const PATRON_EMAIL = '[^\\s@]+@[^\\s@]+\\.[^\\s@]+';

const EMAIL = new RegExp(`^(?:${PATRON_EMAIL})$`);

export function validar(datos: Record<string, string>): Partial<Record<Campo, CodigoError>> {
  const errores: Partial<Record<Campo, CodigoError>> = {};
  for (const campo of CAMPOS) {
    const valor = (datos[campo] ?? '').replace(/\r\n/g, '\n').trim();
    if (!valor || (campo === 'privacidad' && valor !== 'si')) errores[campo] = 'obligatorio';
    else if (campo !== 'privacidad' && valor.length > LIMITES[campo]) errores[campo] = 'largo';
    else if (campo === 'email' && !EMAIL.test(valor)) errores[campo] = 'formato';
  }
  return errores;
}

const ILEGIBLE = Symbol('ilegible');

/** El cuerpo ya leído. HTML, o algo que se anuncia como JSON y no lo es, es ilegible. */
function leido(tipo: string, cuerpo: unknown): unknown {
  if (typeof cuerpo !== 'string') return cuerpo;
  const texto = cuerpo.trim();
  if (texto.startsWith('<')) return ILEGIBLE;
  if (!texto) return undefined;
  try {
    return JSON.parse(texto) as unknown;
  } catch {
    return /json/i.test(tipo) || /^[[{]/.test(texto) ? ILEGIBLE : texto;
  }
}

/**
 * Qué ha pasado con un envío. Un captcha o un aviso de error pueden llegar con un 200:
 * darlos por buenos pierde la petición en silencio. FormSubmit anuncia como HTML su JSON: solo vale si dice que sí.
 */
export function interpretar(estado: number, tipo: string, cuerpo: unknown): 'ok' | 'fallo' {
  if (estado < 200 || estado > 299) return 'fallo';
  const respuesta = leido(tipo, cuerpo);
  if (respuesta === ILEGIBLE || Array.isArray(respuesta)) return 'fallo';
  let confirmado = false;
  if (respuesta && typeof respuesta === 'object') {
    if ('error' in respuesta) return 'fallo';
    const { ok, success } = respuesta as { ok?: unknown; success?: unknown };
    if ([ok, success].some((v) => v !== undefined && v !== true && v !== 'true')) return 'fallo';
    confirmado = ok !== undefined || success !== undefined;
  }
  return /html/i.test(tipo) && !confirmado ? 'fallo' : 'ok';
}
