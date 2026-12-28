import { RUTAS } from '../../lib/rutas';
import { LEGALES, type SlugLegal } from '../legales';
import { textos as expedienta } from './expedienta';
import { libre, textosDe } from './forma';
import { textos as guias } from './guias';
import { enlacesSectores } from './sectores/enlaces';
import { enlaces as soluciones } from './soluciones';
import type { Enlace } from './tipos';

export interface EnlaceMenu {
  texto: string;
  ruta: string;
  /** Las páginas que cuelgan de la entrada, por cómo empieza su ruta. */
  seccion?: string;
}

// El menú se llena historia a historia: nunca un enlace a una página que no existe.
const navegacion: EnlaceMenu[] = [
  { texto: 'Servicios', ruta: RUTAS.servicios.es, seccion: '/capacidades/' },
  { texto: 'Cómo trabajamos', ruta: RUTAS.comoTrabajamos.es },
  { texto: 'Nosotros', ruta: RUTAS.nosotros.es },
  { texto: 'Blog', ruta: '/blog', seccion: '/blog/' },
];

// Los cuatro servicios: el mismo nombre y la misma página en portada, /servicios y pie.
export const fichas = textosDe({
  web: { nombre: 'Web y tienda', ruta: RUTAS.web.es, ver: 'Ver Web y tienda' },
  automatizacion: { nombre: 'Automatización', ruta: RUTAS.automatizacion.es, ver: 'Ver Automatización' },
  ia: { nombre: 'IA', ruta: RUTAS.ia.es, ver: 'Ver IA' },
  medida: { nombre: 'Programas a medida', ruta: RUTAS.medida.es, ver: 'Ver Programas a medida' },
});

// El pie, detrás de los servicios. Son listas abiertas: en otro idioma pueden quedarse vacías.
const sectores: { etiqueta: string; lista: { nombre: string; ruta: string }[] } = enlacesSectores;
const otros: Enlace[] = [
  { texto: soluciones.pie, ruta: soluciones.ruta },
  // Producto propio: aparte de los cuatro servicios.
  { texto: expedienta.nombre, ruta: expedienta.ruta },
  { texto: guias.nombre, ruta: guias.ruta },
];
const legales = Object.fromEntries(LEGALES.map(({ slug, enlace }) => [slug, enlace])) as Record<SlugLegal, string>;

export const es = textosDe({
  saltar: 'Saltar al contenido',
  navegacion,
  menu: 'Menú principal',
  abrirMenu: 'Menú',
  whatsapp: 'WhatsApp',
  contacto: 'Contacto',
  // El selector se escribe en el idioma de destino.
  otroIdioma: 'English',
  // El cierre de cada página (docs/textos.md, «Portada»).
  cierre: {
    titulo: 'Cuéntanos qué tarea te quita más tiempo.',
    texto:
      'En 30 minutos vemos cómo la haces hoy. Después recibes una hoja por escrito con lo que haríamos primero. Es gratis.',
    altMaquina: 'La máquina montada: boca de entrada, rueda, lente, rodillos y bandeja.',
  },
  diagnostico: {
    boton: 'Pide tu diagnóstico gratis',
    mensaje: 'Hola, me gustaría pedir el diagnóstico gratis de 30 minutos.',
    ruta: RUTAS.diagnostico.es,
  },
  // La hoja que recibe el cliente, siempre con su rótulo: no es de ningún encargo real (lámina B).
  hojaEjemplo: {
    titulo: 'Lo que haríamos primero',
    lineas: [
      'Pasar los pedidos de la web a tu programa de gestión.',
      'Preparar la factura a partir de cada pedido.',
      'Avisar al cliente cuando salga su pedido.',
    ],
    rotulo: 'Ejemplo',
  },
  paginaDiagnostico: {
    titulo: 'Diagnóstico gratis de 30 minutos para tu negocio | fluentIA',
    descripcion:
      'Una charla de 30 minutos sobre tu negocio y lo que se puede automatizar. Después recibes una hoja por escrito con lo que haríamos primero. Es gratis.',
    titular: { grande: '30 minutos', resto: 'y una hoja con lo que haríamos primero' },
    entradilla:
      'Hablamos de tu negocio y de las tareas que se pueden automatizar. Después recibes un resumen de una hoja por escrito. Es gratis.',
    irFormulario: 'Ir al formulario',
    whatsapp: 'Pedirlo por WhatsApp',
    pasos: {
      titulo: 'Qué pasa cuando lo pides',
      escribes: {
        titulo: 'Nos escribes',
        texto: 'Cuéntanos a qué te dedicas y qué tarea te quita más tiempo. Te contestamos para acordar el día.',
      },
      hablamos: {
        titulo: 'Hablamos 30 minutos',
        texto:
          'En persona o a distancia, por llamada o videollamada. Nos explicas cómo trabajas hoy y vemos qué se puede automatizar.',
      },
      recibes: { titulo: 'Recibes una hoja', texto: 'Un resumen por escrito con lo que haríamos primero.' },
    },
    formulario: 'Pide el diagnóstico',
    boton: 'Enviar la petición',
    preparar: {
      titulo: 'Si quieres prepararlo',
      texto: 'Piensa en estas tres cosas. Si alguna no la sabes, la vemos en la charla.',
      lista: [
        {
          titulo: 'Qué tarea se repite',
          texto: 'Pasar pedidos a mano, preparar facturas, confirmar citas o contestar los mismos correos.',
        },
        { titulo: 'Con qué la haces', texto: 'Los programas, las hojas de cálculo o el papel que usas ahora.' },
        { titulo: 'Quién la hace', texto: 'Tú, una persona de tu equipo o varias.' },
      ],
    },
  },
  // «contacto» ya es el rótulo de la barra de móvil: la página va aparte.
  paginaContacto: {
    titulo: 'Contacto en Albacete | fluentIA',
    descripcion:
      'Escribe a fluentIA por formulario, WhatsApp o correo. Estamos en Albacete y trabajamos en toda España, en remoto y presencial.',
    titular: 'Escríbenos',
    entradilla:
      'Cuéntanos qué necesitas por el formulario, por WhatsApp o por correo. Estamos en Albacete y trabajamos en toda España, en remoto y presencial.',
    mensaje: 'Hola, os escribo desde la web de fluentIA.',
    formulario: 'Tu mensaje',
    boton: 'Enviar el mensaje',
    irFormulario: 'Ir al formulario',
    whatsapp: 'Escribir por WhatsApp',
    correo: 'Correo',
    lugar: { titulo: 'En Albacete y en toda España', texto: 'En remoto y presencial.' },
    cierre: {
      titulo: 'El diagnóstico es gratis y dura 30 minutos',
      texto: 'Hablamos de tu negocio y después recibes una hoja por escrito con lo que haríamos primero.',
    },
  },
  // El formulario de /diagnostico y /contacto (components/Formulario.astro).
  formulario: {
    campos: {
      nombre: {
        etiqueta: 'Nombre o empresa',
        errores: { obligatorio: 'Escribe tu nombre o el de tu empresa.', largo: 'Usa 120 caracteres como máximo.' },
      },
      email: {
        etiqueta: 'Correo electrónico',
        errores: {
          obligatorio: 'Escribe tu correo para que podamos contestarte.',
          formato: 'Revisa el correo. Tiene que ser como nombre@empresa.es.',
          largo: 'Usa 254 caracteres como máximo.',
        },
      },
      necesidad: {
        etiqueta: 'Qué necesitas',
        errores: { obligatorio: 'Elige una opción. Si dudas, marca «No lo tengo claro».' },
      },
      mensaje: {
        etiqueta: 'Cuéntanos tu caso',
        ayuda:
          'Por ejemplo, qué tarea repites y con qué programas la haces. No incluyas contraseñas ni datos de tus clientes.',
        errores: {
          obligatorio: 'Escribe en una o dos frases qué necesitas.',
          largo: 'El mensaje es demasiado largo. Usa 2.000 caracteres como máximo.',
        },
      },
      // La etiqueta se parte para meter el enlace.
      privacidad: {
        antes: 'He leído la',
        enlace: 'política de privacidad',
        despues: '(se abre en otra pestaña) y acepto que uséis mis datos para contestarme.',
        errores: { obligatorio: 'Marca la casilla para que podamos usar tus datos y contestarte.' },
        // El idioma de la política, cuando no es el de la página.
        hreflang: undefined as string | undefined,
      },
    },
    necesidades: [
      { valor: 'web', texto: 'Una web o una tienda' },
      { valor: 'automatizacion', texto: 'Automatizar tareas o conectar programas' },
      { valor: 'ia', texto: 'Usar IA con correos o documentos' },
      { valor: 'programa', texto: 'Un programa a medida' },
      // Con «peticion», elegirla cambia la clase de petición que se envía.
      { valor: 'demo-expedienta', texto: 'Demo de Expedienta', peticion: 'demo-expedienta' },
      { valor: 'no-lo-tengo-claro', texto: 'No lo tengo claro' },
    ],
    trampa: 'No rellenes este campo',
    // Le sigue el correo.
    aviso:
      'FLUENTIA DIGITAL, S.L. usará estos datos para contestarte. Si no llegamos a trabajar juntos, los borramos a los 12 meses. Puedes pedir que los borremos antes escribiendo a',
    enviando: 'Enviando',
    fallo:
      'No hemos podido confirmar que tu mensaje haya llegado. Lo que has escrito sigue aquí. Prueba otra vez o escríbenos por WhatsApp o por correo.',
    whatsapp: 'WhatsApp',
    correo: 'Correo',
    rutas: { recibido: RUTAS.recibido.es, privacidad: '/privacidad' },
  },
  recibido: {
    titulo: 'Mensaje recibido | fluentIA',
    descripcion: 'Confirmación de que tu mensaje ha llegado a fluentIA.',
    titular: 'Hemos recibido tu mensaje',
    texto: 'Te contestaremos al correo que nos has dejado.',
    volver: 'Volver al inicio',
  },
  // «docs/textos/como-trabajamos.md». El enlace a las preguntas de la portada llega con ellas.
  paginaMetodo: {
    titulo: 'Cómo trabajamos, del diagnóstico a la formación | fluentIA',
    descripcion:
      'Partimos de lo que ya usas, avanzamos por fases con una demostración en cada una, lo dejamos funcionando y enseñamos a tu equipo a usarlo.',
    titular: 'Qué pasa desde la primera charla hasta que lo usas',
    entradilla:
      'Primero hablamos 30 minutos y te mandamos una hoja con lo que haríamos. Si decides seguir, el trabajo tiene estos cuatro pasos.',
    pedimos: 'Te pedimos:',
    recibes: 'Recibes:',
    pasos: [
      {
        titulo: 'Partimos de lo que ya tienes',
        texto:
          'Vemos la tarea con la persona que la hace: qué programa abre, qué copia, a quién pregunta y qué hace cuando falta un dato. Decidimos contigo qué se queda como está y qué se conecta.',
        pedimos: 'un rato con esa persona y acceso a los programas que intervienen.',
        recibes: 'el orden de las fases, con lo que entra en cada una, y un presupuesto cerrado por escrito.',
      },
      {
        titulo: 'Avanzamos por fases, con una demostración en cada una',
        texto:
          'Dividimos el trabajo en partes que se pueden probar. Al acabar cada parte la ves funcionando y nos dices qué falta o qué cambiarías. Con eso preparamos la siguiente.',
        pedimos: 'que venga a la demostración quien lo va a usar y alguien que pueda decidir.',
        recibes: 'una parte que ya se puede probar.',
      },
      {
        titulo: 'Lo dejamos funcionando',
        texto:
          'Lo ponemos en marcha en tu negocio, con tus datos y conectado a tus programas. Comprobamos contigo la tarea completa, del primer paso al último.',
        pedimos: 'elegir un momento con poco trabajo para hacer el cambio.',
        recibes: 'la herramienta en uso.',
      },
      {
        titulo: 'Enseñamos a usarlo',
        texto:
          'Cada persona practica con lo que le toca: quien prepara pedidos aprende esa parte y quien factura, la suya. También vemos qué hacer cuando aparece un aviso. La formación va incluida en el servicio.',
        pedimos: 'que esté quien lo va a usar cada día.',
        recibes: 'un equipo que sabe manejarlo.',
      },
    ],
    // Siempre con su rótulo: no son notas de ningún encargo real.
    demostracion: {
      notas: ['El albarán sale bien.', 'Falta el campo de observaciones.', 'Cambiar el orden de la lista.'],
      rotulo: 'Ejemplo',
    },
    altMaquina: 'La máquina montada y funcionando.',
    despues: {
      titulo: 'El mantenimiento lo decides tú',
      parrafos: [
        'Puedes llevarlo por tu cuenta con la formación recibida o contratar el mantenimiento. Es opcional y lo hablamos antes de terminar, cuando ya has visto qué se usa y qué conviene vigilar.',
        'Si más adelante quieres añadir otro servicio, se conecta con lo que ya está funcionando.',
      ],
    },
    donde: {
      titulo: 'En Albacete y en toda España',
      texto: 'Trabajamos en persona y a distancia. Las demostraciones también pueden hacerse por videollamada.',
    },
    plazo: {
      titulo: 'El plazo sale del trabajo que haya que hacer',
      texto:
        'Influyen el número de programas que hay que conectar, el estado de los datos y el tiempo que tu equipo pueda dedicar a las pruebas. Con el diagnóstico hecho se puede hablar de fechas sobre algo concreto.',
    },
    cierre: {
      titulo: 'El primer paso son 30 minutos',
      texto:
        'En persona, por llamada o por videollamada. Trae una tarea que te quite tiempo y después te decimos por escrito por dónde empezaríamos.',
    },
  },
  // «docs/textos/servicios.md», con la composición de la lámina «servicios-b».
  paginaServicios: {
    titulo: 'Servicios: web, automatización, IA y programas | fluentIA',
    descripcion:
      'Web y tienda, automatización, IA y programas a medida. Cuatro servicios que se contratan por separado y se conectan con los programas que ya usas.',
    titular: 'Cuatro servicios conectados con los programas que ya usas',
    entradilla:
      'Puedes contratar uno solo. Si más adelante añades otro, lo conectamos con el primero y con la gestión que ya tienes.',
    usas: {
      titulo: 'Lo que ya usas',
      programas: ['Facturación', 'Almacén', 'Agenda', 'Correo', 'Hojas de cálculo'],
    },
    problemas: {
      titulo: 'Elige por el problema que tienes',
      nota: 'Es una primera orientación. En el diagnóstico miramos cómo haces la tarea y puede salir otro orden.',
      empezar: 'Empezaríamos por',
      lista: [
        {
          id: 'web' as const,
          problema: 'Los pedidos y las consultas llegan por teléfono y se apuntan a mano',
          texto: 'Páginas de empresa, tiendas y reservas que dejan cada petición donde trabaja tu equipo.',
          ...fichas.web,
        },
        {
          id: 'automatizacion' as const,
          problema: 'Alguien pasa los mismos datos de un programa a otro',
          texto: 'Lo que hoy copias de un programa a otro: pedidos, altas de clientes, facturas y recordatorios.',
          ...fichas.automatizacion,
        },
        {
          id: 'ia' as const,
          problema: 'Se acumulan correos y documentos por leer',
          texto: 'Lee correos y documentos, los clasifica y prepara un borrador para que lo revise una persona.',
          ...fichas.ia,
        },
        {
          id: 'medida' as const,
          problema: 'Cada persona del equipo lleva su propia hoja de cálculo',
          texto: 'Una herramienta propia para el trabajo que hoy sostienes con hojas de cálculo y papel.',
          ...fichas.medida,
        },
      ],
    },
    recorrido: {
      titulo: 'Un pedido pasa por los cuatro',
      pasos: [
        { id: 'web' as const, titulo: 'Entra por la web.', texto: 'El cliente elige el producto y deja sus datos.' },
        {
          id: 'automatizacion' as const,
          titulo: 'La automatización lo lleva a tu gestión.',
          texto: 'Crea el pedido, prepara la factura y avisa al cliente.',
        },
        {
          id: 'ia' as const,
          titulo: 'La IA lee lo que llega escrito de otra forma.',
          texto: 'De un pedido por correo saca los datos y te los deja para revisar.',
        },
        {
          id: 'medida' as const,
          titulo: 'El programa a medida lo enseña en una pantalla.',
          texto: 'Tu equipo ve qué hay que preparar, qué ha salido y qué espera respuesta.',
        },
      ],
      // Demostración de la lámina, siempre con su rótulo y sin datos inventados.
      hoja: {
        titulo: 'Pedido',
        rotulo: 'Ejemplo',
        campos: [
          { nombre: 'Producto', valor: 'Elegido en la web', marcado: false },
          { nombre: 'Factura', valor: 'Preparada', marcado: true },
          { nombre: 'Correo del cliente', valor: 'Para revisar', marcado: true },
          { nombre: 'Estado', valor: 'Por preparar', marcado: true },
        ],
      },
    },
    tienes: {
      titulo: 'Tu programa de facturación se puede quedar donde está',
      parrafos: [
        'Antes de proponer nada miramos qué usas: facturación, almacén, agenda, correo y hojas de cálculo. Lo que funciona se queda. Hay programas que no permiten sacar o meter datos desde fuera; si el tuyo es uno de ellos, te lo decimos y buscamos otra forma.',
        'La formación para usar lo que instalamos va incluida. El mantenimiento posterior es opcional.',
      ],
      enlace: 'Ver cómo trabajamos',
      ruta: RUTAS.comoTrabajamos.es,
    },
    cierre: {
      titulo: '¿No sabes cuál de los cuatro necesitas?',
      texto:
        'Cuéntanos la tarea. En 30 minutos vemos cómo la haces y después recibes una hoja por escrito con lo que haríamos primero.',
    },
  },
  pie: {
    servicios: 'Servicios',
    fichas: Object.values(fichas),
    sectores,
    otros,
    legales,
    lema: 'El equipo técnico de quien no lo tiene.',
    lugar: 'Hecho en Albacete',
    financiacion: 'Financiación europea',
    logoUe: 'Cofinanciado por la Unión Europea',
    logoMinisterio: 'Ministerio de Trabajo y Economía Social · Fondos Europeos',
    logoJunta: 'Junta de Comunidades de Castilla-La Mancha',
  },
  // Alrededor de los textos legales, que salen de docs/textos/.
  legal: {
    enPie: 'Páginas legales',
    indice: 'En esta página',
    otras: 'Las otras páginas legales',
    portada: 'Volver a la portada',
  },
  inicio: {
    titulo: 'Automatización, IA y webs para empresas en Albacete | fluentIA',
    descripcion:
      'Automatizaciones, IA, webs y programas a medida conectados con lo que ya usas. Pide un diagnóstico gratis de 30 minutos.',
    hero: {
      // Una lista por línea de escritorio; cada trozo es una línea en móvil.
      titular: [libre(['Lo repetitivo']), libre(['lo hace', 'la máquina.'])],
      entradilla: 'Automatizaciones, IA, webs y programas a medida, conectados con lo que ya usas.',
      saltar: 'Saltar la animación',
      altMaquina: 'Máquina de cinco módulos: boca de entrada, rueda, lente, rodillos y bandeja.',
      servicios: 'Servicios',
      pasos: [
        { id: 'web' as const, titulo: 'Web y tienda', lineas: libre(['Web y tienda']), frase: 'Por donde entra el trabajo.', tipo: 'servicio' },
        { id: 'automatizacion' as const, titulo: 'Automatización', lineas: libre(['Automatización']), frase: 'Lo que se repite, sin copiarlo a mano.', tipo: 'servicio' },
        { id: 'ia' as const, titulo: 'IA', lineas: libre(['IA']), frase: 'Lee, clasifica y contesta.', tipo: 'servicio' },
        { id: 'medida' as const, titulo: 'Programas a medida', lineas: libre(['Programas', 'a medida']), frase: 'Tu gestión en un solo sitio.', tipo: 'servicio' },
        { id: 'entra', titulo: 'Entra un encargo', lineas: libre(['Entra un', 'encargo']), frase: 'Un correo, un pedido o una factura, como te llegan hoy.', tipo: 'resultado' },
        { id: 'hecho', titulo: 'Sale hecho', lineas: libre(['Sale hecho']), frase: 'Lo revisas y decides tú.', tipo: 'resultado' },
      ],
    },
    modulo: {
      titulo: 'Se empieza por un módulo.',
      texto: 'Cada pieza hace una cosa y se engancha a las demás. Pones la que te hace falta hoy.',
    },
    servicios: {
      titulo: 'Lo que entra por la web llega a tu gestión sin copiarlo.',
      entradilla: 'Empezamos por los programas que ya usas y conectamos con ellos lo que falta.',
      web: { ...fichas.web, texto: 'Recibe pedidos, reservas y consultas, y los deja donde trabaja tu equipo.' },
      automatizacion: {
        ...fichas.automatizacion,
        texto: 'Pasa los datos de un programa a otro, prepara la factura y avisa al cliente.',
      },
      ia: { ...fichas.ia, texto: 'Lee correos y documentos, saca los datos y prepara la respuesta para que la revises.' },
      medida: {
        ruta: fichas.medida.ruta,
        ver: fichas.medida.ver,
        // Una línea por elemento.
        nombre: libre(['Programas', 'a medida']),
        texto: 'Reúne en una sola pantalla lo que hoy llevas en varias hojas de cálculo.',
      },
      // Demostración de la lámina: se enseña siempre con su rótulo.
      ejemplo: {
        hojas: ['pedidos.xlsx', 'reparto.xlsx', 'facturas.xlsx'],
        titulo: 'Una pantalla',
        texto: 'Pedidos, reparto y facturas juntos.',
        rotulo: 'Ejemplo',
      },
    },
    // La banda que resume la página «Cómo trabajamos».
    metodo: {
      titulo: 'Lo ves funcionando antes de seguir',
      enlace: 'Ver cómo trabajamos',
      ruta: RUTAS.comoTrabajamos.es,
      pasos: [
        { titulo: 'Partimos de lo que ya tienes.', texto: 'Miramos la tarea con quien la hace.' },
        { titulo: 'Avanzamos por fases.', texto: 'En cada una hay una demostración.' },
        { titulo: 'Lo dejamos funcionando.', texto: 'Con tus datos y tus programas.' },
        { titulo: 'Enseñamos a usarlo.', texto: 'La formación va incluida.' },
      ],
    },
  },
});
