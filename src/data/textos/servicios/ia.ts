// Ficha de IA. Textos: docs/textos/ia.md, sin cambios.
// «escena» es la demostración de la lámina: siempre con su rótulo y sin datos inventados.
import { textosDe } from '../forma';

export const textos = textosDe({
  titulo: 'IA para correos, facturas y documentos | fluentIA',
  descripcion:
    'IA que lee correos y documentos, saca los datos y prepara la respuesta para que la revises. Qué hace, qué decide tu equipo y por dónde empezar.',
  cabecera: {
    titular: 'La IA prepara la respuesta y tú la apruebas',
    texto:
      'Lee los correos y documentos que recibe tu negocio, saca los datos y deja un borrador. Una persona de tu equipo lo revisa, y tú decides qué puede salir sin revisión.',
  },
  trabajos: {
    titulo: 'Tres trabajos con papeles de por medio',
    // Los tres pasos llevan en el documento los dos puntos: en pantalla el nombre va sin ellos.
    lista: [
      {
        nombre: 'Una factura de proveedor',
        pasos: [
          { nombre: 'Lee:', texto: 'el PDF que llega al correo.' },
          { nombre: 'Prepara:', texto: 'proveedor, fecha, base, impuestos y vencimiento, listos para registrar.' },
          { nombre: 'Revisas:', texto: 'que coincide con el albarán antes de contabilizarla.' },
        ],
      },
      {
        nombre: 'Un pedido escrito a su manera',
        pasos: [
          { nombre: 'Lee:', texto: '«Lo de siempre, pero esta vez el doble de cajas pequeñas».' },
          { nombre: 'Prepara:', texto: 'las líneas del pedido, a partir de los anteriores de ese cliente.' },
          { nombre: 'Revisas:', texto: 'referencias y cantidades antes de que pase al almacén.' },
        ],
      },
      {
        nombre: 'Una consulta por WhatsApp o por la web',
        pasos: [
          { nombre: 'Lee:', texto: 'la pregunta y a qué se refiere.' },
          { nombre: 'Prepara:', texto: 'la respuesta, con tus horarios, tus condiciones y el estado del pedido.' },
          { nombre: 'Revisas:', texto: 'lo que se sale de lo habitual.' },
        ],
      },
    ],
  },
  decides: {
    titulo: 'Tú decides qué sale sin revisión',
    parrafos: [
      'Hay preguntas con una respuesta fija: el horario, la dirección o cómo pedir cita. Si quieres, la IA puede contestarlas con el texto que tú hayas aprobado. Las reclamaciones y los precios especiales los sigues aprobando tú.',
      'Proponemos empezar revisando cada borrador. Cuando hayas visto suficientes, eliges qué respuestas pueden salir solas.',
    ],
  },
  falla: {
    titulo: 'La IA se equivoca, y hay que contar con ello',
    parrafos: [
      'Puede leer mal una cifra borrosa o entender otra cosa en una frase ambigua. Por eso dejamos el documento original al lado del dato y marcamos lo que no ha podido leer con claridad.',
      'No la usaríamos para decidir a quién contratas, un diagnóstico médico o una cuestión legal.',
    ],
  },
  modelo: {
    titulo: 'La que mejor resuelva tu tarea en ese momento',
    texto:
      'Los modelos de IA cambian cada pocos meses. No trabajamos atados a uno: elegimos el que mejor funciona para lo que necesitas. Tus datos se guardan en tus propias bases de datos.',
  },
  incluye: {
    titulo: 'Lo que montamos y lo que enseñamos',
    lista: [
      'La conexión con tu correo, tu WhatsApp o la carpeta donde llegan los documentos.',
      'La información de tu negocio con la que responde, revisada contigo.',
      'La pantalla donde apruebas, corriges o descartas.',
      'La prueba con documentos tuyos antes de ponerla en marcha.',
      'La formación del equipo.',
    ],
  },
  conexiones: {
    titulo: 'Leer un documento es la mitad de la tarea',
    automatizacion: {
      antes: 'La otra mitad es llevar los datos a su sitio, y de eso se encarga la ',
      fuerte: 'automatización',
      despues: '.',
    },
    consultas: {
      antes: 'Las consultas pueden entrar por tu ',
      fuerte: 'web',
      medio: ' y la revisión puede hacerse dentro de un ',
      segundo: 'programa a medida',
      despues: '.',
    },
  },
  cierre: {
    titulo: 'Piensa en el correo que más veces has contestado este mes',
    texto:
      'Tráelo a la charla. En 30 minutos vemos qué parte puede preparar la IA y qué parte tiene que seguir en tus manos. Después te lo dejamos por escrito en una hoja.',
  },
  escena: {
    rotulo: 'Ejemplo',
    correo: {
      titulo: 'Llega un correo',
      texto: '«Buenos días, me llegó ayer el pedido y una de las piezas viene rota. ¿Cómo hago el cambio?»',
    },
    borrador: {
      titulo: 'Borrador preparado',
      texto:
        '«Sentimos lo de la pieza. Hemos abierto el cambio con los datos de tu pedido. ¿Nos mandas una foto del golpe para avisar al transportista?»',
      aprobar: 'Aprobar',
      corregir: 'Corregir',
    },
    // Lo que enseña la hoja del cierre: tareas de este servicio, no de otro.
    hoja: {
      titulo: 'Lo que haríamos primero',
      lineas: [
        'Sacar los datos de las facturas de proveedor para que los revises.',
        'Preparar las líneas de los pedidos que llegan escritos.',
        'Dejar un borrador de respuesta a las consultas por WhatsApp.',
      ],
      rotulo: 'Ejemplo',
    },
    factura: ['Proveedor', 'Fecha', 'Base', 'Impuestos', 'Vencimiento'],
    sola: { titulo: 'Puede salir sola, si tú quieres', lista: ['El horario', 'La dirección', 'Cómo pedir cita'] },
    persona: { titulo: 'Lo apruebas tú', lista: ['Las reclamaciones', 'Los precios especiales', 'Lo que no entienda bien'] },
    dato: {
      original: 'Documento original',
      titulo: 'Dato leído',
      campos: ['Proveedor', 'Fecha', 'Base', 'Vencimiento'],
      dudoso: { campo: 'Base', texto: 'No se lee con claridad' },
    },
  },
});
