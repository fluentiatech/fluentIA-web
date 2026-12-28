// «docs/textos/nosotros.md», tal cual. Los componentes los reciben por propiedades.
import { textosDe } from './forma';

/** El enlace de la banda de la portada a /nosotros. */
export const enlaceTrayectoria = { texto: 'Conoce mi trayectoria', ruta: '/nosotros' };

export const nosotros = textosDe({
  titulo: 'Diego Morales, fundador de fluentIA en Albacete | fluentIA',
  descripcion:
    'Soy físico de formación, antes en Capgemini, y fundador de fluentIA. Trabajamos desde Albacete en toda España, en remoto y presencial.',
  titular: 'Soy Diego Morales y hago el trabajo que contratas',
  carta: {
    lugar: 'Albacete',
    saludo: 'Hola:',
    parrafos: [
      'Soy físico de formación y antes de fundar fluentIA trabajé en Capgemini.',
      'En fluentIA hacemos automatizaciones, inteligencia artificial, programas a medida y webs, conectados con lo que ya usas. Trabajamos para negocios que no tienen equipo técnico.',
      'Antes de contar cómo se trabaja en tu negocio, es razonable que sepas a quién se lo cuentas.',
    ],
  },
  // También es el pie de la foto y la firma de la carta.
  foto: { alt: 'Diego Morales, fundador de fluentIA', nombre: 'Diego Morales', cargo: 'fundador de fluentIA' },
  linkedin: {
    texto: 'Ver mi perfil de LinkedIn',
    url: 'https://www.linkedin.com/in/diego-morales-parra-27a666276/',
  },
  trayectoria: {
    titulo: 'De la física a fluentIA',
    pasos: [
      { paso: 'Física', texto: 'Me formé como físico.' },
      { paso: 'Capgemini', texto: 'Trabajé allí antes de fundar fluentIA.' },
      { paso: 'fluentIA', texto: 'Soy su fundador. La empresa está en Albacete.' },
    ],
  },
  metodo: {
    titulo: 'Cómo trabajamos en fluentIA',
    puntos: [
      {
        titulo: 'Partimos de lo que ya usas',
        texto: 'Miramos qué programas, hojas y correos intervienen y decidimos contigo qué se queda.',
      },
      { titulo: 'Avanzamos por fases', texto: 'En cada una ves una demostración y nos dices qué cambiarías.' },
      { titulo: 'Lo dejamos funcionando', texto: 'Enseñamos a tu equipo a usarlo, porque la formación va incluida.' },
      { titulo: 'El mantenimiento lo decides tú', texto: 'Es opcional.' },
    ],
    enlace: { texto: 'Ver cómo trabajamos', ruta: '/como-trabajamos' },
  },
  recibes: {
    titulo: 'Lo que recibes y lo que es tuyo',
    cosas: [
      {
        cosa: 'Una hoja con lo que haríamos primero',
        texto: 'Te llega después del diagnóstico, que es gratis y dura 30 minutos.',
      },
      { cosa: 'Un presupuesto cerrado', texto: 'Lo recibes por escrito.' },
      { cosa: 'El código', texto: 'Si te hacemos un programa a medida, el código es tuyo y te lo entregamos.' },
      { cosa: 'Tus datos', texto: 'Se guardan en tus propias bases de datos.' },
    ],
  },
  donde: {
    titulo: 'En Albacete y en toda España',
    texto:
      'Trabajamos en remoto y presencial. La charla del diagnóstico puede ser en persona, por llamada o por videollamada.',
  },
  posdata: { antes: 'P. D. Si antes quieres preguntar algo, ', enlace: 'escríbenos', ruta: '/contacto' },
  banda: {
    titulo: 'Soy Diego Morales, fundador de fluentIA',
    texto:
      'Físico de formación, antes en Capgemini. Trabajamos desde Albacete en toda España, en remoto y presencial.',
  },
});
