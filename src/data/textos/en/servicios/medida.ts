// «docs/textos/en/custom-software.md», tal cual.
import type { textos as es } from '../../servicios/medida';

export const textos: typeof es = {
  titulo: 'Custom software for your day-to-day work | fluentIA',
  descripcion: 'Job sheets, order tracking or stock control in software made for your business. When it is worth it and when an existing program is enough.',
  cabecera: {
    titular: 'Software for the work your spreadsheet can no longer handle',
    texto: 'The spreadsheet started out as a list. Now it has tabs, colours that only one person understands and three copies in your email. We can turn that work into a program the whole team can use.',
  },
  compensa: {
    titulo: 'Before building a program, check whether it already exists',
    si: {
      titulo: 'It is worth building if',
      lista: [
        'Several people edit the same data and overwrite each other’s work.',
        'The work goes through paper, a spreadsheet and a program, and gets written in all three.',
        'You have tried software for your industry and your team has gone back to the spreadsheet.',
        'When the person who keeps the spreadsheet is away, the work stops.',
      ],
    },
    no: {
      titulo: 'An existing program is enough if',
      lista: [
        'You need accounting, payroll or standard invoicing. There is software for that and it is better to use it.',
        'One person keeps the spreadsheet and it works for them.',
        'The software you have already does it and nobody has set it up.',
      ],
    },
  },
  parte: {
    titulo: 'An example: the job sheet',
    texto: 'The technician opens the job sheet on their phone, enters the hours and materials, takes a photo and collects the customer’s signature. The office receives it complete and can prepare the invoice from that data.',
    mas: 'Along the same lines we can build:',
    lista: [
      {
        nombre: 'Order tracking:',
        texto: 'what is pending, in preparation or sent, and who is handling it.',
      },
      {
        nombre: 'Stock control:',
        texto: 'what comes in, what goes out and where each product is kept.',
      },
      { nombre: 'Inspections and checks:', texto: 'a checklist with photos and a date.' },
      {
        nombre: 'Customer area:',
        texto: 'a place where they can look up their documents, orders or appointments.',
      },
      {
        nombre: 'Management summary:',
        texto: 'the figures you now put together by hand every week.',
      },
    ],
  },
  incluye: {
    titulo: 'We build it with the people who will use it',
    parrafos: [
      'We start by watching the task where it is done: the spreadsheet, the paper and the shortcuts people have come up with. Then we build it in parts, with a demonstration of each one, so that your team can test it and ask for changes.',
      'We transfer the data you already have, decide with you what each person can see and change, and show the team how to use it. If you want us to keep looking after it, maintenance is arranged separately.',
    ],
  },
  tuyo: {
    titulo: 'The software is yours',
    texto: 'At the end we hand over the code. The data is in your own databases, so you can carry on with us or with another team.',
  },
  conexiones: {
    titulo: 'The new software works alongside what you already have',
    lista: [
      { servicio: 'web', antes: 'Orders can come in from the ', fuerte: 'website', despues: '.' },
      {
        servicio: 'automatizacion',
        antes: '',
        fuerte: 'Automation',
        despues: ' sends completed work to invoicing.',
      },
      {
        servicio: 'ia',
        antes: '',
        fuerte: 'AI',
        despues: ' fills in the record from an email or a document.',
      },
    ],
  },
  cierre: {
    titulo: 'Open that spreadsheet and show it to us',
    texto: 'Thirty minutes gives us an idea of what it does, who uses it and where it falls short. We reply with one written page: what we would do first.',
  },
  escena: {
    rotulo: 'Example',
    hojas: ['jobs.xlsx', 'jobs (copy).xlsx', 'jobs (use this one).xlsx'],
    pantalla: {
      menu: ['Jobs', 'Orders', 'Customers'],
      titulo: 'Job list',
      columnas: ['Job', 'Assigned to', 'Status'],
      filas: [
        ['Assembly at the customer’s home', 'Workshop', 'In preparation'],
        ['Boiler service', 'Technician', 'Pending'],
        ['Bookcase delivery', 'Delivery', 'Sent'],
      ],
    },
    movil: {
      titulo: 'Job sheet',
      trabajo: { nombre: 'Job', valor: 'Boiler service' },
      horas: 'Hours',
      material: 'Materials used',
      foto: 'Photo',
      firma: 'Customer’s signature',
      boton: 'Send to the office',
    },
  },
};
