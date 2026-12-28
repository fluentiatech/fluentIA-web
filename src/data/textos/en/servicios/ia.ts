// «docs/textos/en/ai.md», tal cual.
import type { textos as es } from '../../servicios/ia';

export const textos: typeof es = {
  titulo: 'AI for emails, invoices and documents | fluentIA',
  descripcion: 'AI that reads emails and documents, picks out the data and drafts the reply for you to review. What it does, what your team decides and where to start.',
  cabecera: {
    titular: 'AI drafts the reply and you approve it',
    texto: 'It reads the emails and documents your business receives, picks out the data and leaves a draft. Someone on your team reviews it, and you decide what can go out without review.',
  },
  trabajos: {
    titulo: 'Three jobs that involve paperwork',
    lista: [
      {
        nombre: 'A supplier invoice',
        pasos: [
          { nombre: 'It reads:', texto: 'the PDF that arrives by email.' },
          {
            nombre: 'It prepares:',
            texto: 'supplier, date, net amount, tax and due date, ready to record.',
          },
          {
            nombre: 'You check:',
            texto: 'that it matches the delivery note before it goes into the accounts.',
          },
        ],
      },
      {
        nombre: 'An order written in the customer’s own words',
        pasos: [
          { nombre: 'It reads:', texto: '‘The usual, but twice as many small boxes this time.’' },
          {
            nombre: 'It prepares:',
            texto: 'the order lines, based on that customer’s previous orders.',
          },
          {
            nombre: 'You check:',
            texto: 'product codes and quantities before it goes to the warehouse.',
          },
        ],
      },
      {
        nombre: 'An enquiry by WhatsApp or through the website',
        pasos: [
          { nombre: 'It reads:', texto: 'the question and what it is about.' },
          {
            nombre: 'It prepares:',
            texto: 'the reply, with your opening hours, your terms and the status of the order.',
          },
          { nombre: 'You check:', texto: 'anything out of the ordinary.' },
        ],
      },
    ],
  },
  decides: {
    titulo: 'You decide what goes out without review',
    parrafos: [
      'Some questions have a fixed answer: your opening hours, your address or how to make an appointment. If you want, AI can answer them with text you have approved. You still approve complaints and special prices yourself.',
      'We suggest starting by reviewing every draft. Once you have seen enough of them, you choose which replies can go out on their own.',
    ],
  },
  falla: {
    titulo: 'AI makes mistakes, and you have to allow for that',
    parrafos: [
      'It can misread a blurred figure or misunderstand an ambiguous sentence. That is why we keep the original document next to the data and mark what it could not read clearly.',
      'We would not use it to decide who you hire, a medical diagnosis or a legal question.',
    ],
  },
  modelo: {
    titulo: 'The one that does your task best at the time',
    texto: 'AI models change every few months. We are not tied to one: we choose the one that works best for what you need. Your data is stored in your own databases.',
  },
  incluye: {
    titulo: 'What we set up and what we teach',
    lista: [
      'The connection to your email, your WhatsApp or the folder where documents arrive.',
      'The information about your business that it uses to reply, checked with you.',
      'The screen where you approve, correct or discard.',
      'A test with your own documents before it goes live.',
      'Training for your team.',
    ],
  },
  conexiones: {
    titulo: 'Reading a document is half the task',
    automatizacion: {
      antes: 'The other half is getting the data where it belongs, and that is done by ',
      fuerte: 'automation',
      despues: '.',
    },
    consultas: {
      antes: 'Enquiries can come in through your ',
      fuerte: 'website',
      medio: ' and the review can take place inside ',
      segundo: 'custom software',
      despues: '.',
    },
  },
  cierre: {
    titulo: 'Think of the email you have answered most often this month',
    texto: 'Bring it with you. In 30 minutes we look at which part AI can prepare and which part has to stay in your hands. Afterwards we put it in writing for you on one page.',
  },
  escena: {
    rotulo: 'Example',
    correo: {
      titulo: 'An email arrives',
      texto: '‘Good morning, my order arrived yesterday and one of the parts is broken. How do I exchange it?’',
    },
    borrador: {
      titulo: 'Draft ready',
      texto: '‘We are sorry about the part. We have opened the exchange with your order details. Could you send us a photo of the damage so that we can notify the carrier?’',
      aprobar: 'Approve',
      corregir: 'Correct',
    },
    hoja: {
      titulo: 'What we would do first',
      lineas: [
        'Pick out the data from supplier invoices for you to review.',
        'Prepare the order lines from written orders.',
        'Leave a draft reply to WhatsApp enquiries.',
      ],
      rotulo: 'Example',
    },
    factura: ['Supplier', 'Date', 'Net amount', 'Tax', 'Due date'],
    sola: {
      titulo: 'Can go out on its own, if you want',
      lista: ['Your opening hours', 'Your address', 'How to make an appointment'],
    },
    persona: {
      titulo: 'You approve it',
      lista: ['Complaints', 'Special prices', 'Anything it does not understand well'],
    },
    dato: {
      original: 'Original document',
      titulo: 'Data read',
      campos: ['Supplier', 'Date', 'Net amount', 'Due date'],
      dudoso: { campo: 'Net amount', texto: 'Not clearly legible' },
    },
  },
};
