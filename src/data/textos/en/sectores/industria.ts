// «docs/textos/en/industry.md», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../../lib/rutas';
import type { industria as es } from '../../sectores/industria';

export const industria: typeof es = {
  ruta: RUTAS.industria.en,
  titulo: 'Manufacturing: job sheets and delivery notes | fluentIA',
  descripcion: 'Job sheets on a phone, delivery notes connected to the invoice and machine stoppages on record. What we can automate in a factory or a workshop.',
  nombre: { lineas: ['Manufacturing'], ancho: 9.9 },
  titular: 'The job sheet reaches the office without being copied out',
  entrada: 'For factories, workshops and installation companies where production is written down on paper and someone types it in later.',
  ejemplo: 'Example',
  loResuelve: 'Handled by:',
  varios: { antes: 'Handled by:', y: 'and' },
  escena: {
    tipo: 'parte',
    hojas: [
      {
        titulo: 'On paper',
        campos: [
          { nombre: 'Works order', valor: 'Current one' },
          { nombre: 'Operation', valor: 'Assembly', tachado: 'Cutting' },
          { nombre: 'Material', valor: 'Screws', tachado: 'Nuts' },
          { nombre: 'Issue', valor: 'Part missing' },
          { nombre: 'Signature', valor: 'Operator' },
        ],
      },
      {
        titulo: 'On the tablet',
        campos: [
          { nombre: 'Works order', valor: 'Current one' },
          { nombre: 'Operation', valor: 'Assembly' },
          { nombre: 'Material', valor: 'Screws' },
          { nombre: 'Issue', valor: 'Part missing' },
          { nombre: 'Signature', valor: 'Operator' },
        ],
      },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'Follow a production order and you will see where it gets copied',
      rotulos: { hoy: 'What usually happens:', texto: 'What we can do:' },
      tareas: [
        {
          titulo: 'Customer’s order',
          hoy: 'It arrives as a PDF and someone types it in',
          texto: 'Read it and prepare the order lines for you to review',
          servicio: 'ia',
        },
        {
          titulo: 'Works order',
          hoy: 'It is printed, and if it changes there are two versions on the shop floor',
          texto: 'Show the current version on a screen',
          servicio: 'medida',
        },
        {
          titulo: 'Job sheet',
          hoy: 'It is filled in at the end of the shift, from memory',
          texto: 'Record hours and materials as each operation is finished',
          servicio: 'medida',
        },
        {
          titulo: 'Quality control sheet',
          hoy: 'It is filed in a folder and is hard to find',
          texto: 'Keep it with its photos, next to the works order and the batch',
          servicio: 'medida',
        },
        {
          titulo: 'Delivery note',
          hoy: 'It is signed on paper and comes back days later',
          texto: 'Have it signed on a phone and prepare the invoice',
          servicio: 'automatizacion',
          tambien: 'medida',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'Breakdowns are reported at the machine',
      parrafos: [
        'The operator can choose the machine, describe the fault and attach a photo. Maintenance can receive the alert and record what was done and which part was changed.',
        'With that history you can look up how many times a machine has stopped and why. Regular checks can send an alert when they are due.',
        'We can also connect the machine so that the software collects its data without anyone writing it down. It depends on the machine and on what it allows to be read, and it is one of the first things we check.',
      ],
      ficha: {
        tipo: 'ficha',
        titulo: 'Breakdown report',
        campos: [
          { nombre: 'Machine', valor: 'Press stopped' },
          { nombre: 'Fault', valor: 'Leaking oil from the side' },
          { nombre: 'Photo', valor: 'Photo attached' },
          { nombre: 'Notified', valor: 'Maintenance' },
        ],
      },
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'Assembly, repairs and installations',
          parrafos: [
            'The technician can have the works order, the address and the planned materials on their phone. When they finish, they collect the signature and send the job sheet. If they work in places with poor coverage, we allow for that from the start so that they can fill it in and send it later.',
          ],
        },
        {
          titulo: 'Your ERP stays if it does its job',
          parrafos: [
            'We can take works orders, items and customers from it, and send back hours, materials used and delivery notes. SAP Business One, Business Central, Odoo, Sage 200 and a3ERP, for example, allow connections. It depends on your version and your licence, and it is one of the first things we check.',
            'Custom software can be installed on your company’s own servers.',
          ],
          ver: ['medida'],
        },
        {
          titulo: 'One section or a single document',
          parrafos: [
            'Changing the whole plant at once is risky. We would start with the document that gets retyped most often, for example the job sheet or the delivery note, and in one section only. The person who fills it in tests it at the demonstration and tells us what is not needed.',
          ],
          ver: ['automatizacion', 'ia', 'web'],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'Bring us a completed job sheet from yesterday',
    texto: 'With that sheet in front of us, in 30 minutes we look at what gets copied, who does it and where data is lost. Afterwards you get a one-page written summary of what we would do first.',
  },
};
