// «docs/textos/en/solutions.md», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../lib/rutas';
import type { textos as es } from '../soluciones';

export const textos: typeof es = {
  titulo: 'Twelve everyday problems and how to solve them | fluentIA',
  descripcion: 'Orders copied by hand, stock that does not match, lost appointments or job sheets on paper. Find your problem and see what we can do.',
  ruta: RUTAS.soluciones.en,
  ejemplo: 'Example',
  loResuelve: 'Handled by:',
  cabecera: {
    titular: 'Find the task that takes up your time',
    texto: 'These are twelve common problems in small and medium-sized businesses. For each one we explain what we can do and which service handles it.',
  },
  atajos: 'Problem groups',
  grupos: [
    {
      nombre: 'Orders and customers',
      corto: 'Orders',
      ancla: 'pedidos',
      encabezado: 'An order, from your inbox to your software',
    },
    {
      nombre: 'Appointments and enquiries',
      corto: 'Appointments',
      ancla: 'citas',
      encabezado: 'Appointments and enquiries',
    },
    { nombre: 'Paperwork and tracking', corto: 'Paperwork', ancla: 'papeles', encabezado: 'The office screen' },
  ],
  problemas: [
    {
      numero: 1,
      titulo: 'I copy out orders that arrive by email',
      texto: 'We can have each email read as it arrives, so that the order appears in your business software. If a product code does not exist, it is set aside for you to check.',
      resuelve: {
        servicio: 'ia',
        nombre: 'AI',
        resto: ', which reads the email, together with Automation, which enters the order.',
      },
    },
    {
      numero: 2,
      titulo: 'The stock on the website does not match the shop',
      texto: 'We connect the online shop to the software at the counter so that both read the same stock. A sale in either place takes the item off both.',
      resuelve: { servicio: 'web', nombre: 'Website and shop', resto: '.' },
    },
    {
      numero: 3,
      titulo: 'Every quote takes me several phone calls',
      texto: 'A form can ask for the measurements, material, finish and photos in one go. If your prices follow a rule, the website can give a guide price.',
      resuelve: { servicio: 'web', nombre: 'Website and shop', resto: '.' },
    },
    {
      numero: 4,
      titulo: 'I add the same customer in three places',
      texto: 'You fill in the record once and it is created in your invoicing software, your calendar and your documents folder. If the phone number changes, it is updated in all three.',
      resuelve: { servicio: 'automatizacion', nombre: 'Automation', resto: '.' },
    },
    {
      numero: 5,
      titulo: 'I lose appointments because I can’t answer the phone',
      texto: 'Your customer can see the free slots and book on the website while you are with someone else. The appointment goes into the calendar you already use, if it allows connections.',
      resuelve: { servicio: 'web', nombre: 'Website and shop', resto: '.' },
    },
    {
      numero: 6,
      titulo: 'People forget their appointments',
      texto: 'We can send a reminder before the appointment, with the option to confirm or change it. If someone cancels, the slot becomes free again.',
      resuelve: { servicio: 'automatizacion', nombre: 'Automation', resto: '.' },
    },
    {
      numero: 7,
      titulo: 'I answer the same questions every day',
      texto: 'Opening hours, your address, whether you have a size, how an order is going. AI drafts the reply with your information, and you decide which ones can go out without review.',
      resuelve: { servicio: 'ia', nombre: 'AI', resto: '.' },
    },
    {
      numero: 8,
      titulo: 'Some messages go unanswered',
      texto: 'They come in by email, through the website or by WhatsApp while you are busy with something else. AI can read them and leave a draft reply, and you review it before it goes out.',
      resuelve: { servicio: 'ia', nombre: 'AI', resto: '.' },
    },
    {
      numero: 9,
      titulo: 'Supplier invoices pile up in my email',
      texto: 'AI reads the PDF and prepares the supplier, date, amounts and due date. You check the data with the invoice in front of you and approve it.',
      resuelve: { servicio: 'ia', nombre: 'AI', resto: '.' },
    },
    {
      numero: 10,
      titulo: 'Paper job sheets arrive late and are hard to read',
      texto: 'The technician fills in the job sheet on their phone, with photos, materials and a signature. The office receives it when it is sent and invoices from that data.',
      resuelve: { servicio: 'medida', nombre: 'Custom software', resto: '.' },
    },
    {
      numero: 11,
      titulo: 'Nobody knows which spreadsheet is the right one',
      texto: 'We move the data into a program with a single version. Each person sees what concerns them, and there is a record of who changed what.',
      resuelve: { servicio: 'medida', nombre: 'Custom software', resto: '.' },
    },
    {
      numero: 12,
      titulo: 'To see how we are doing, I have to gather data from several places',
      texto: 'We can bring together sales, pending orders and hours on one screen, taken from the software where they already are. Monday’s report no longer has to be put together by hand.',
      resuelve: { servicio: 'medida', nombre: 'Custom software', resto: '.' },
    },
  ],
  escenas: {
    correo: {
      titulo: 'Order email',
      productos: ['Oak table', 'two chairs'],
      cola: ', home delivery.',
      campos: [
        { nombre: 'In your business software', valor: 'Entered', marcado: false },
        { nombre: 'Old product code', valor: 'Set aside to check', marcado: true },
      ],
    },
    existencias: {
      titulo: 'Stock',
      campos: [
        { nombre: 'On the website', valor: 'Available', marcado: false },
        { nombre: 'At the counter', valor: 'Available', marcado: false },
      ],
      nota: 'One list for both',
    },
    presupuesto: { titulo: 'Quote form', casillas: ['Measurements', 'Material', 'Finish', 'Photos'] },
    alta: {
      titulo: 'Customer record',
      campos: [
        { nombre: 'Invoicing', valor: 'Created', marcado: false },
        { nombre: 'Calendar', valor: 'Created', marcado: false },
        { nombre: 'Documents', valor: 'Created', marcado: false },
      ],
    },
    reserva: {
      titulo: 'Book an appointment',
      huecos: [
        { texto: 'Taken', estado: 'ocupado' },
        { texto: 'Free', estado: 'libre' },
        { texto: 'Selected', estado: 'elegido' },
        { texto: 'Free', estado: 'libre' },
      ],
    },
    recordatorio: { mensaje: 'We will see you tomorrow afternoon. Reply Confirm or Change.', respuesta: 'Confirm' },
    pregunta: { mensaje: 'Do you have my size?', respuesta: 'Draft ready. Waiting for you to review it.' },
    mensajes: {
      titulo: 'Unanswered',
      campos: [
        { nombre: 'Message', valor: 'Read', marcado: false },
        { nombre: 'Draft', valor: 'Ready', marcado: false },
        { nombre: 'Reply', valor: 'To review', marcado: true },
      ],
    },
    factura: [
      { nombre: 'Supplier', valor: 'Read', marcado: false },
      { nombre: 'Date', valor: 'Read', marcado: false },
      { nombre: 'Amounts', valor: 'Read', marcado: false },
      { nombre: 'Due date', valor: 'To be checked', marcado: true },
    ],
    parte: [
      { nombre: 'Photos', valor: 'Added', marcado: false },
      { nombre: 'Materials', valor: 'Recorded', marcado: false },
      { nombre: 'Signature', valor: 'Collected on the phone', marcado: false },
    ],
    version: [
      { nombre: 'Version', valor: 'Only one', marcado: false },
      { nombre: 'Last change', valor: 'Office', marcado: false },
      { nombre: 'Before that', valor: 'Technician', marcado: false },
    ],
    panel: 'Sales, pending orders and hours',
  },
  cierre: {
    titulo: 'Is yours not on the list?',
    texto: 'Describe it as you would to a colleague. In 30 minutes we look at how you do it today, and afterwards you get one page with what we would do first.',
  },
};
