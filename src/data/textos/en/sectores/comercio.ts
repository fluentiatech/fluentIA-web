// «docs/textos/en/retail.md», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../../lib/rutas';
import type { comercio as es } from '../../sectores/comercio';

export const comercio: typeof es = {
  ruta: RUTAS.comercio.en,
  titulo: 'Shops and crafts: online shop, stock and orders | fluentIA',
  descripcion: 'Stock shared between the counter and the website, custom orders with their measurements, and returns in order. What we can automate in a shop or a workshop.',
  nombre: { lineas: ['Shops and', 'crafts'], ancho: 6.8 },
  titular: 'The same stock at the counter and on the website',
  entrada: 'For shops, workshops and craftspeople who sell in person, online or both. If you sell the last one in the shop, the website can stop offering it.',
  ejemplo: 'Example',
  loResuelve: 'Handled by:',
  varios: { antes: 'Handled by:', y: 'and' },
  escena: {
    tipo: 'ficha',
    titulo: 'Return',
    campos: [
      { nombre: 'Reason', valor: 'Change of size' },
      { nombre: 'Condition of the item', valor: 'Unworn' },
      { nombre: 'Stock', valor: 'Back in stock' },
      { nombre: 'Refund', valor: 'Credit note pending' },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'What can be taken off your hands, from opening to closing time',
      tareas: [
        {
          titulo: 'At opening time: the overnight orders',
          texto: 'Today you open the orders from your website and copy them into your business software. The automation can create them there when they come in and notify whoever prepares them.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'Mid-morning: a customer asks if you have a size left',
          texto: 'They ask by WhatsApp while you are taking someone else’s payment. AI can draft the reply using your actual stock, and you send it when you finish.',
          servicio: 'ia',
        },
        {
          titulo: 'In the afternoon: a return',
          texto: 'You have to find the receipt, check the item, put it back in stock and issue the credit note. With a return record, those steps stay in order and the stock is corrected when you close it.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'At closing time: what needs restocking',
          texto: 'We can prepare a list of what has fallen below the minimum you set, grouped by supplier. You add or remove items and place the order.',
          servicio: 'automatizacion',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'The quote starts with complete details',
      parrafos: [
        'A made-to-order lamp, table or dress is not sold with a ‘Buy’ button. You need measurements, material, finish and a date.',
        'The website can ask for them in order and accept photos or a sketch. If your prices follow a rule, it can also work out a guide price. The order reaches you as a workshop record, and the customer keeps a copy of what they asked for.',
      ],
      ficha: {
        tipo: 'ficha',
        titulo: 'Custom order',
        campos: [
          { nombre: 'Type of piece', valor: 'Table' },
          { nombre: 'Measurements', valor: 'Length, width and height' },
          { nombre: 'Wood', valor: 'Oak' },
          { nombre: 'Finish', valor: 'Oil' },
          { nombre: 'Photo', valor: 'Photo attached' },
          { nombre: 'Status', valor: 'To be confirmed' },
        ],
      },
      resuelve: 'web',
      modulo: 'web',
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'You can stay on your marketplace and have your own shop too',
          parrafos: [
            'Orders from both places can end up in the same list, as long as the platform allows connections. Amazon and Etsy do, depending on your plan or your account, and we check this before we start.',
            {
              fuerte: 'Software we can connect to.',
              texto: 'For example, Shopify, WooCommerce and Holded. It depends on your version and your plan, and we check this before we start.',
            },
          ],
        },
        {
          titulo: 'We would start with the stock',
          parrafos: [
            'When stock is right in one place, the online shop, returns and restocking can all rely on it. If you make things to order, the first step is usually the quote form.',
          ],
          ver: ['automatizacion', 'ia', 'medida'],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'Tell us how you write down an order today',
    texto: 'We can look at it in your shop or by video call. It takes 30 minutes, it is free, and afterwards we send you one page with what we would do first.',
  },
};
