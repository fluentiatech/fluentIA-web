// La mejora con JavaScript del formulario. Sin él, el navegador valida y envía un POST normal.
import { CAMPOS, CAMPOS_TECNICOS, interpretar, validar, type Campo, type CodigoError } from '../lib/formulario';

// FormSubmit ha llegado a tardar 46 s en contestar (28 dic 2026): cortar antes da por perdido un envío que quizá llega.
const PLAZO = 90_000;

type Control = HTMLInputElement | HTMLTextAreaElement;

export function iniciarFormulario(form: HTMLFormElement): void {
  const control = (nombre: string) => form.elements.namedItem(nombre) as Control;
  const parte = (selector: string) => form.querySelector(selector) as HTMLElement;
  const estado = parte('[data-estado]');
  const fallo = parte('[data-fallo]');
  const boton = parte('button[type="submit"]');
  // Las piezas: un grupo de botones de opción. El error se marca en el grupo y el foco va a la elegida o a la primera.
  const necesidad = form.elements.namedItem('necesidad') as RadioNodeList;
  const piezas = Array.from(necesidad) as HTMLInputElement[];
  const elegida = () => piezas.find((p) => p.checked);
  const marcado = (campo: Campo) => (campo === 'necesidad' ? parte('#campo-necesidad') : control(campo));
  const enfocar = (campo: Campo) => (campo === 'necesidad' ? (elegida() ?? piezas[0]) : control(campo))?.focus();
  const peticion = control(CAMPOS_TECNICOS.peticion);
  // Del formulario y no del campo oculto: al recargar, el navegador puede devolverle el valor anterior.
  const peticionDePagina = form.dataset.peticionPagina ?? '';
  let enviando = false;

  const datos = (): Record<string, string> =>
    Object.fromEntries(Array.from(new FormData(form), ([nombre, valor]) => [nombre, String(valor)]));

  // El navegador deja de avisar y de cortar en silencio lo que se pega: hay un aviso mejor.
  form.noValidate = true;
  form.querySelectorAll('[maxlength]').forEach((e) => e.removeAttribute('maxlength'));

  // Una opción puede pedir otra clase de petición (la demo de un producto).
  const ajustarPeticion = () => {
    peticion.value = elegida()?.dataset.peticion ?? peticionDePagina;
  };
  piezas.forEach((p) => p.addEventListener('change', ajustarPeticion));

  const pedida = new URLSearchParams(location.search).get('necesidad');
  const deLaDireccion = piezas.find((p) => p.value === pedida);
  if (deLaDireccion && !elegida()) deLaDireccion.checked = true;
  // Siempre: la opción puede venir ya puesta por el navegador, sin «change».
  ajustarPeticion();

  function pintar(campo: Campo, codigo: CodigoError | undefined) {
    const aviso = parte(`#error-${campo}`);
    aviso.textContent = codigo ? (aviso.dataset[codigo] ?? '') : '';
    aviso.hidden = !codigo;
    if (codigo) marcado(campo).setAttribute('aria-invalid', 'true');
    else marcado(campo).removeAttribute('aria-invalid');
  }

  // Un campo con error se revisa mientras se corrige. Los demás, al enviar.
  const revisar = (suceso: Event) => {
    const tocado = suceso.target as Control;
    const campo = CAMPOS.find((c) => c === tocado.name);
    if (campo && marcado(campo).hasAttribute('aria-invalid')) pintar(campo, validar(datos())[campo]);
  };
  form.addEventListener('input', revisar);
  form.addEventListener('change', revisar);

  /** Sin «disabled», que haría perder el foco. */
  function ocupado(si: boolean) {
    enviando = si;
    estado.textContent = si ? (form.dataset.enviando ?? '') : '';
    if (si) boton.setAttribute('aria-disabled', 'true');
    else boton.removeAttribute('aria-disabled');
  }

  function avisar() {
    fallo.hidden = false;
    fallo.focus();
  }

  async function enviar() {
    if (enviando) return;
    const valores = datos();
    const errores = validar(valores);
    CAMPOS.forEach((campo) => pintar(campo, errores[campo]));
    fallo.hidden = true;
    const primero = CAMPOS.find((campo) => errores[campo]);
    if (primero) return enfocar(primero);
    // Si la trampa la ha rellenado un gestor de contraseñas, la persona ve las otras vías.
    if (valores[CAMPOS_TECNICOS.trampa]) return avisar();

    ocupado(true);
    // La vuelta es solo del envío sin JavaScript.
    const cuerpo = new URLSearchParams(valores);
    cuerpo.delete(CAMPOS_TECNICOS.retorno);
    const corte = new AbortController();
    const plazo = setTimeout(() => corte.abort(), PLAZO);
    let resultado: 'ok' | 'fallo' = 'fallo';
    try {
      const respuesta = await fetch(form.dataset.ajax ?? form.action, {
        method: 'POST',
        body: cuerpo,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        signal: corte.signal,
      });
      const tipo = respuesta.headers.get('content-type') ?? '';
      resultado = interpretar(respuesta.status, tipo, await respuesta.text());
    } catch {
      // Sin red o fuera de plazo: es un fallo y no se borra nada.
    } finally {
      clearTimeout(plazo);
    }

    if (resultado === 'fallo') {
      ocupado(false);
      return avisar();
    }
    // Sigue ocupado hasta cambiar de página, para que no salga un segundo envío.
    form.reset();
    location.assign(form.dataset.recibido ?? '');
  }

  form.addEventListener('submit', (suceso) => {
    suceso.preventDefault();
    void enviar();
  });

  // Al volver atrás desde la confirmación, la página puede salir de la memoria tal como se dejó.
  // En «pageshow» el navegador ya ha devuelto a los campos lo que tenían, también cuando lo hace después del script.
  window.addEventListener('pageshow', (suceso) => {
    ajustarPeticion();
    if (suceso.persisted) ocupado(false);
  });

  // El botón de la cabecera que apunta a esta misma página baja al formulario sin recargar ni borrar.
  document.addEventListener('click', (suceso) => {
    const enlace = (suceso.target as Element).closest<HTMLAnchorElement>('a[data-cta="diagnostico"]');
    if (!enlace || enlace.origin !== location.origin || enlace.pathname !== location.pathname) return;
    if (suceso.button || suceso.ctrlKey || suceso.metaKey || suceso.shiftKey || suceso.altKey) return;
    suceso.preventDefault();
    form.closest('section')?.scrollIntoView();
    enfocar(CAMPOS[0] as Campo);
  });
}
