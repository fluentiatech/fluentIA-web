// «docs/textos/en/websites.md», tal cual.
import type { textos as es } from '../../servicios/web';

export const textos: typeof es = {
  titulo: 'Websites and online shops linked to your software | fluentIA',
  descripcion: 'Company websites, online shops and booking pages that pass each order to your business software. Book a free 30-minute assessment.',
  cabecera: {
    titular: 'A website that takes the order and enters it in your business software',
    texto: 'We build company websites, online shops and booking pages. What the customer enters there reaches the software your team works with.',
  },
  recoge: {
    titulo: 'Four things your website can collect for you',
    pedidos: {
      titulo: 'Orders.',
      texto: 'The customer chooses, pays and gets a confirmation. The order updates the stock and is ready to prepare.',
    },
    reservas: {
      titulo: 'Bookings.',
      texto: 'The page shows the free slots in your calendar and enters the appointment there.',
    },
    presupuestos: {
      titulo: 'Quote requests.',
      texto: 'Instead of a ‘Contact us’ box, the form asks for what you need to work out a price: measurements, material, finish, photos and date.',
    },
    consultas: {
      titulo: 'Enquiries.',
      texto: 'Each one goes, with its subject, to the person who deals with it, and a record is kept.',
    },
  },
  arreglar: {
    titulo: 'Sometimes it is enough to fix the one you have',
    parrafos: [
      'If your website looks fine but the orders end up in an email that someone copies out, the connection may be all that is missing. We check that before suggesting a new one.',
      'And if you want a simple page with your opening hours, address and phone number, a template may do the job. A website of your own makes sense when it has to take in work or connect to other software.',
    ],
  },
  incluye: {
    titulo: 'What we do from start to finish',
    lista: [
      {
        nombre: 'Structure and copy.',
        texto: 'We decide with you what visitors need to find and what they should be able to do.',
      },
      { nombre: 'Its own design.', texto: 'Based on your brand, your photos and your product.' },
      {
        nombre: 'Connection to your business software.',
        texto: 'Stock, prices, calendar or orders, depending on what you use.',
      },
      {
        nombre: 'Set-up for search engines.',
        texto: 'Titles, descriptions and a sitemap, so that Google can understand each page.',
      },
      {
        nombre: 'Simple editing.',
        texto: 'We can set it up so that you change text, photos and prices without calling us.',
      },
      { nombre: 'Training.', texto: 'We show you how to run the website and handle the orders.' },
    ],
  },
  conexiones: {
    titulo: 'What can happen after the order comes in',
    lista: [
      {
        servicio: 'automatizacion',
        antes: 'With ',
        fuerte: 'Automation',
        despues: ', the website tells the customer when their order leaves and prepares the invoice.',
      },
      {
        servicio: 'ia',
        antes: 'With ',
        fuerte: 'AI',
        despues: ', written enquiries are sorted and a draft reply is waiting for you.',
      },
      {
        servicio: 'medida',
        antes: 'With ',
        fuerte: 'custom software',
        despues: ', orders from the website and from the counter appear on the same screen.',
      },
    ],
  },
  cierre: {
    titulo: 'Show us your website, or tell us why you don’t have one',
    texto: 'We go over how orders and enquiries reach you today. It takes 30 minutes, and afterwards we send you one page with what we would do first.',
  },
  escena: {
    rotulo: 'Example',
    presupuesto: ['Measurements', 'Material', 'Finish', 'Photos', 'Date'],
    pedido: {
      titulo: 'Your order',
      producto: { nombre: 'Product', valor: 'Table and two chairs' },
      cantidad: 'Quantity',
      envio: { nombre: 'Delivery method', valor: 'Home delivery' },
      comentario: { nombre: 'Comment', valor: 'Could you bring it in the afternoon?' },
      boton: 'Place order',
    },
    oficina: {
      titulo: 'Orders in the office',
      columnas: ['Product', 'Delivery', 'Payment'],
      filas: [
        { celdas: ['Table and two chairs', 'Home delivery', 'Paid'], estado: 'marcada' },
        { celdas: ['Bookcase', 'Collect in store', 'Paid'] },
        { celdas: ['Desk', 'Home delivery', 'Pending'] },
        { celdas: ['Wooden bench', 'Collect in store', 'Paid'] },
      ],
    },
  },
};
