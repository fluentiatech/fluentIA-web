// docs/textos/sector-citas.md, sin cambios.
import { sectorDe } from '../forma';

export const citas = sectorDe({
  ruta: '/sectores/negocios-con-cita',
  titulo: 'Negocios con cita: reservas y recordatorios | fluentIA',
  descripcion:
    'Reservas en tu agenda, recordatorios y lista de espera para peluquerías, clínicas, talleres y academias. Pide un diagnóstico gratis de 30 minutos.',
  nombre: { lineas: ['Negocios', 'con cita'], ancho: 6.1 },
  titular: 'La cita se apunta aunque estés atendiendo',
  entrada:
    'Para peluquerías, clínicas, talleres, centros de estética y academias. Tu cliente ve los huecos libres, elige uno y puede quedar apuntado en tu agenda, si permite conectarse.',
  ejemplo: 'Ejemplo',
  loResuelve: 'Lo resuelve:',
  varios: { antes: 'Lo resuelven:', y: 'y' },
  // La conversación es la del «Al lado» del documento.
  escena: {
    tipo: 'chat',
    turnos: [
      { quien: 'Cliente', texto: 'Hola, ¿tenéis hueco el jueves por la tarde?', propio: false },
      { quien: 'Negocio', texto: 'Sí. Quedan libres primera hora y última hora. ¿Cuál prefieres?', propio: true },
      { quien: 'Cliente', texto: 'Última hora.', propio: false },
      { quien: 'Negocio', texto: 'Apuntado. El miércoles te mandamos un recordatorio.', propio: true },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'Reservar, recordar y volver a llenar el hueco',
      tareas: [
        {
          titulo: 'La reserva',
          texto:
            'Puede hacerse desde la web o por WhatsApp. Tú marcas los servicios, cuánto dura cada uno y quién lo hace, y se ofrecen los huecos que encajan.',
          servicio: 'web',
        },
        {
          titulo: 'El recordatorio',
          texto:
            'Sale antes de la cita y el cliente responde si viene o si necesita cambiarla. Un aviso no garantiza que se presente, pero te enteras antes de quien no puede ir.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'La lista de espera',
          texto: 'Cuando alguien cancela, se puede avisar a quien esperaba ese día. El primero que confirma se queda el hueco.',
          servicio: 'automatizacion',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'Lo que necesitas saber, antes de que entre por la puerta',
      parrafos: [
        'En una peluquería, el tinte de la última vez. En un taller, la matrícula y la avería. En una academia, el curso y los pagos pendientes. Podemos reunirlo en una ficha que se abre desde la agenda.',
      ],
      // Lámina.
      ficha: {
        tipo: 'ficha',
        titulo: 'Ficha de taller',
        campos: [
          { nombre: 'Vehículo', valor: 'Matrícula apuntada' },
          { nombre: 'Motivo de la visita', valor: 'Ruido al frenar' },
          { nombre: 'Trabajo anterior', valor: 'Cambio de aceite' },
          { nombre: 'Al terminar', valor: 'Avisar al terminar' },
        ],
      },
      resuelve: 'medida',
      modulo: 'medida',
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'El siguiente paso queda apuntado',
          parrafos: [
            'El taller puede avisar de que el coche está listo. La clínica puede recordar la próxima revisión. La peluquería puede proponer la siguiente cita. Son mensajes cortos que hoy dependen de que alguien se acuerde.',
          ],
          resuelve: 'automatizacion',
        },
        {
          titulo: 'Horario, aparcamiento y si hace falta cita',
          parrafos: [
            'La IA puede preparar esas respuestas con la información que tú le des. Empieza con borradores que apruebas tú, y después eliges cuáles salen sin revisión.',
          ],
          resuelve: 'ia',
        },
        {
          titulo: 'Lo clínico lo contesta un profesional',
          parrafos: [
            'El sistema puede encargarse de citas, horarios y documentos administrativos. Las preguntas sobre síntomas, resultados y tratamientos las contesta tu equipo. Los datos se guardan en tus propias bases de datos, y antes de empezar acordamos contigo cuáles se usan y quién los ve.',
          ],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'Empezaríamos por la agenda que ya usas',
    texto:
      'Dinos cuál es, aunque sea de papel. Google Calendar, Outlook, Calendly y SimplyBook.me, por ejemplo, permiten conectarse; según tu plan, y se comprueba antes de empezar. En 30 minutos vemos cómo apuntas hoy las citas y qué huecos se pierden. Después recibes una hoja por escrito con lo que haríamos primero.',
  },
});
