// «docs/textos/en/automation.md», tal cual.
import type { textos as es } from '../../servicios/automatizacion';

export const textos: typeof es = {
  titulo: 'Automate orders, invoices and notifications | fluentIA',
  descripcion: 'Orders, new customers, invoices and reminders that move between programs without being copied by hand. Tell us which one takes up most of your time.',
  cabecera: {
    titular: 'Order details are typed only once',
    texto: 'The customer types them when placing the order. From there, the automation carries them to the delivery note, the invoice and the dispatch notice.',
  },
  tareas: {
    titulo: 'When this happens, that gets done',
    cuando: 'When…',
    puede: 'The automation can…',
    lista: [
      {
        cuando: 'An order comes in through the website',
        puede: 'Create it in your business software and notify whoever prepares it',
      },
      {
        cuando: 'A delivery note is signed',
        puede: 'Prepare the invoice with its details for you to review',
      },
      {
        cuando: 'An appointment is coming up',
        puede: 'Send a reminder and record whether the customer confirms or changes it',
      },
      {
        cuando: 'A new customer fills in the form',
        puede: 'Add them to your invoicing software and open their folder',
      },
      { cuando: 'A delivery leaves', puede: 'Send the customer the tracking number' },
      {
        cuando: 'A return arrives',
        puede: 'Open the record, notify the warehouse and leave the credit note pending',
      },
      {
        cuando: 'Stock of a product runs low',
        puede: 'Notify purchasing with the product code and the supplier',
      },
    ],
  },
  dudoso: {
    titulo: 'Anything unclear is set aside and you are told',
    parrafos: [
      'An order may arrive with a product code that no longer exists or an incomplete address. For those cases we agree with you what gets checked and who is told. The order is set aside, with the reason written down, until someone sorts it out.',
      'Every step is recorded: what came in, what was done and at what time. That way you can look up what happened with a particular order.',
    ],
  },
  incluye: {
    titulo: 'First we map out the task as you do it today',
    parrafos: [
      'We sit down with the person who does it and write down the steps, the exceptions and the software involved. Many exceptions are only in one person’s head, and they should be written down before anything is automated.',
      'With that we connect the software, test it with real cases of yours and show it to you in stages. At the end it is up and running, and your team knows how to read the alerts and what to do about them.',
    ],
  },
  aMano: {
    titulo: 'Some tasks are not worth automating',
    texto: 'If something happens a few times a year or changes every time, it usually works out better to do it by hand.',
  },
  conexiones: {
    titulo: 'Where the data comes from and where it goes',
    lista: [
      {
        servicio: 'web',
        antes: '',
        fuerte: 'Website and shop',
        despues: ' gives it the orders and bookings.',
      },
      {
        servicio: 'ia',
        antes: '',
        fuerte: 'AI',
        despues: ' reads what arrives in an email or a document and picks out the data.',
      },
      {
        servicio: 'medida',
        antes: '',
        fuerte: 'Custom software',
        despues: ' stores what has no place in your current software.',
      },
    ],
  },
  cierre: {
    titulo: 'What do you copy from one screen to another today?',
    texto: 'Show us in 30 minutes, in person or remotely. Afterwards you get a one-page written summary of what we would automate first.',
  },
  escena: {
    rotulo: 'Example',
    campos: [
      { nombre: 'Product', valor: 'Table and two chairs' },
      { nombre: 'Delivery', valor: 'Home delivery' },
      { nombre: 'Notification', valor: 'By email' },
    ],
    papeles: [
      { titulo: 'Order', nota: 'Filled in by the customer.' },
      { titulo: 'Delivery note', nota: 'Uses those details.' },
      { titulo: 'Invoice', nota: 'Ready to review.' },
    ],
    envio: {
      titulo: 'Dispatch notice',
      texto: 'Your order has left:',
      marcas: ['table and two chairs', 'home delivery'],
    },
    gestion: {
      titulo: 'Your business software',
      columnas: ['Order', 'Delivery', 'Status'],
      filas: [
        {
          celdas: ['Table and two chairs', 'Home delivery', 'Added automatically'],
          estado: 'marcada',
        },
        { celdas: ['Bookcase', 'Collect in store', 'Completed'] },
        { celdas: ['Desk', 'Home delivery', 'Set aside'], estado: 'fuera' },
        { celdas: ['Wooden bench', 'Collect in store', 'Completed'] },
      ],
    },
    apartado: 'Order set aside. The product code is not in the catalogue. Check before preparing.',
    factura: { titulo: 'Invoice', producto: 'Table and two chairs', nota: 'Ready for you to review' },
    cliente: {
      titulo: 'Message to the customer',
      texto: 'We have received your order. We will write to you when it leaves.',
    },
  },
};
