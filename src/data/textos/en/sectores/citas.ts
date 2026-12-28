// «docs/textos/en/appointments.md», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../../lib/rutas';
import type { citas as es } from '../../sectores/citas';

export const citas: typeof es = {
  ruta: RUTAS.citas.en,
  titulo: 'Appointment businesses: bookings and reminders | fluentIA',
  descripcion: 'Bookings in your calendar, reminders and a waiting list for hairdressers, clinics, garages and tuition centres. Book a free 30-minute assessment.',
  nombre: { lineas: ['Appointment', 'businesses'], ancho: 8.6 },
  titular: 'Appointments get booked while you are with a customer',
  entrada: 'For hairdressers, clinics, garages, beauty salons and tuition centres. Your customer sees the free slots, chooses one, and the appointment can go into your calendar if it allows connections.',
  ejemplo: 'Example',
  loResuelve: 'Handled by:',
  varios: { antes: 'Handled by:', y: 'and' },
  escena: {
    tipo: 'chat',
    turnos: [
      { quien: 'Customer', texto: 'Hello, do you have anything free on Thursday afternoon?', propio: false },
      { quien: 'Business', texto: 'Yes. The first and last slots are free. Which would you prefer?', propio: true },
      { quien: 'Customer', texto: 'The last one.', propio: false },
      { quien: 'Business', texto: 'Booked. We will send you a reminder on Wednesday.', propio: true },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'Book, remind and fill the slot again',
      tareas: [
        {
          titulo: 'The booking',
          texto: 'It can be made on the website or by WhatsApp. You set the services, how long each one takes and who does it, and the customer is offered the slots that fit.',
          servicio: 'web',
        },
        {
          titulo: 'The reminder',
          texto: 'It goes out before the appointment, and the customer replies to say whether they are coming or need to change it. A reminder does not guarantee that they will turn up, but you find out sooner who cannot come.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'The waiting list',
          texto: 'When someone cancels, the people waiting for that day can be told. The first one to confirm gets the slot.',
          servicio: 'automatizacion',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'What you need to know before they walk in',
      parrafos: [
        'At a hairdresser’s, the colour used last time. At a garage, the number plate and the fault. At a tuition centre, the course and any payments due. We can bring it together in a record that opens from the calendar.',
      ],
      ficha: {
        tipo: 'ficha',
        titulo: 'Garage record',
        campos: [
          { nombre: 'Vehicle', valor: 'Number plate noted' },
          { nombre: 'Reason for visit', valor: 'Noise when braking' },
          { nombre: 'Previous work', valor: 'Oil change' },
          { nombre: 'When finished', valor: 'Let the customer know' },
        ],
      },
      resuelve: 'medida',
      modulo: 'medida',
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'The next step is written down',
          parrafos: [
            'The garage can let the customer know that the car is ready. The clinic can send a reminder about the next check-up. The hairdresser can suggest the next appointment. These are short messages that now depend on someone remembering.',
          ],
          resuelve: 'automatizacion',
        },
        {
          titulo: 'Opening hours, parking and whether an appointment is needed',
          parrafos: [
            'AI can draft those replies with the information you give it. It starts with drafts that you approve, and later you choose which ones go out without review.',
          ],
          resuelve: 'ia',
        },
        {
          titulo: 'Clinical questions are answered by a professional',
          parrafos: [
            'The system can handle appointments, opening hours and administrative documents. Questions about symptoms, results and treatments are answered by your team. The data is stored in your own databases, and before we start we agree with you which data is used and who can see it.',
          ],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'We would start with the calendar you already use',
    texto: 'Tell us which one it is, even if it is on paper. Google Calendar, Outlook, Calendly and SimplyBook.me, for example, allow connections. It depends on your plan, and we check this before we start. In 30 minutes we look at how you write down appointments today and which slots are lost. Afterwards you get a one-page written summary of what we would do first.',
  },
};
