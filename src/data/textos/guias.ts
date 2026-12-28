// El índice de guías y lo que rodea a cada una: docs/textos/guias.md y el final de cada documento de guias/.
import { textos as expedienta } from './expedienta';

const enlace: { texto: string; ruta: string } = { texto: 'Ver qué hace Expedienta', ruta: expedienta.ruta };
/** La segunda salida de los dos cierres. */
const otra: string =
  '¿Te quita más tiempo otra tarea del despacho? La vemos en 30 minutos y después recibes una hoja con lo que haríamos primero.';

/** El titular del cierre del índice, y el de las guías que no traen preguntas. */
const busca: string = 'Expedienta busca en el archivo de tu despacho';
const enLasGuias: string =
  'Expedienta es el programa de fluentIA para asesorías y gestorías. Busca en los documentos del despacho, en la legislación y en los convenios, y te dice de dónde sale lo que responde.';

export const textos = {
  ruta: '/guias' as string,
  titulo: 'Guías de IA para asesorías y gestorías | fluentIA' as string,
  descripcion:
    'Tres guías para asesorías y gestorías: qué tareas resuelve la IA, cómo encaja con tu programa de gestión y qué revisar en protección de datos.' as string,
  titular: 'Tres guías sobre IA para asesorías y gestorías' as string,
  cabecera:
    'Explican qué puede hacer la IA en un despacho, cómo encaja con los programas que ya usas y qué comprobar antes de darle acceso a los datos de tus clientes.' as string,
  aviso: 'Las guías son informativas y no sustituyen al asesoramiento de tu delegado de protección de datos.' as string,
  leer: 'Leer la guía' as string,
  verTodas: 'Ver todas las guías' as string,
  /** El rótulo del índice de cada guía. */
  indice: 'En esta guía' as string,
  /** El enlace del pie y el paso de la ruta. */
  nombre: 'Guías' as string,
  ruta_rotulo: 'Ruta' as string,
  /** La firma de cada guía, con los minutos en medio. */
  firma: { antes: 'Por Diego Morales, fundador de fluentIA ·' as string, despues: 'min de lectura' as string },
  cierre: {
    titulo: busca,
    texto:
      'Es el programa de fluentIA para asesorías y gestorías. Consulta tus documentos, la legislación y los convenios, y te dice de dónde sale lo que responde.' as string,
    enlace,
    otra,
  },
  cierreGuia: { titulo: busca, texto: enLasGuias, enlace, otra },
  cierreConPreguntas: {
    titulo: 'Haz estas mismas preguntas a Expedienta' as string,
    texto: `${enLasGuias} En la demo puedes plantearnos las preguntas de esta guía.`,
    enlace,
    otra,
  },
};
