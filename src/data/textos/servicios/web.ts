// Ficha de Web y tienda. Textos: docs/textos/web-y-tienda.md, sin cambios.
// «escena» es la demostración de la lámina: siempre con su rótulo y sin datos inventados.
import { textosDe } from '../forma';

/** El artículo que acompaña a la ficha, solo en español. */
export const articulo = { texto: 'Leer: web a medida o plantilla', ruta: '/blog/web-a-medida-vs-plantilla' };

export const textos = textosDe({
  titulo: 'Webs y tiendas online conectadas a tu gestión | fluentIA',
  descripcion:
    'Webs de empresa, tiendas online y reservas que pasan cada pedido a tu programa de gestión. Pide un diagnóstico gratis de 30 minutos.',
  cabecera: {
    titular: 'Una web que recoge el pedido y lo apunta en tu gestión',
    texto:
      'Hacemos webs de empresa, tiendas online y páginas de reserva. Lo que el cliente escribe en ellas llega al programa donde trabaja tu equipo.',
  },
  recoge: {
    titulo: 'Cuatro cosas que tu web puede recoger por ti',
    pedidos: { titulo: 'Pedidos.', texto: 'El cliente elige, paga y recibe la confirmación. El pedido baja el stock y queda listo para preparar.' },
    reservas: { titulo: 'Reservas.', texto: 'La página enseña los huecos libres de tu agenda y apunta la cita en ella.' },
    presupuestos: {
      titulo: 'Peticiones de presupuesto.',
      texto:
        'En lugar de un «Contacta con nosotros», el formulario pregunta lo que necesitas para calcular: medidas, material, acabado, fotos y fecha.',
    },
    consultas: { titulo: 'Consultas.', texto: 'Cada una llega con su asunto a la persona que la lleva, y queda registrada.' },
  },
  arreglar: {
    titulo: 'A veces basta con arreglar la que hay',
    parrafos: [
      'Si tu web se ve bien pero los pedidos acaban en un correo que alguien copia, puede que solo falte la conexión. Lo miramos antes de proponerte una nueva.',
      'Y si lo que buscas es una página sencilla con tu horario, tu dirección y tu teléfono, una plantilla puede servirte. Una web propia tiene sentido cuando debe recoger trabajo o conectarse con otros programas.',
    ],
  },
  incluye: {
    titulo: 'Lo que hacemos de principio a fin',
    lista: [
      { nombre: 'Estructura y textos.', texto: 'Decidimos contigo qué tiene que encontrar quien entra y qué debe poder hacer.' },
      { nombre: 'Diseño propio.', texto: 'Parte de tu marca, tus fotos y tu producto.' },
      { nombre: 'Conexión con tu gestión.', texto: 'Stock, precios, agenda o pedidos, según lo que uses.' },
      { nombre: 'Preparación para buscadores.', texto: 'Títulos, descripciones y mapa del sitio, para que Google entienda cada página.' },
      { nombre: 'Edición sencilla.', texto: 'Podemos dejarla preparada para que cambies textos, fotos y precios sin llamarnos.' },
      { nombre: 'Formación.', texto: 'Te enseñamos a llevar la web y los pedidos.' },
    ],
  },
  conexiones: {
    titulo: 'Lo que puede pasar después de recibir el pedido',
    lista: [
      {
        servicio: 'automatizacion' as const,
        antes: 'Con ',
        fuerte: 'Automatización',
        despues: ', la web avisa al cliente cuando sale su envío y prepara la factura.',
      },
      {
        servicio: 'ia' as const,
        antes: 'Con ',
        fuerte: 'IA',
        despues: ', las consultas que llegan escritas se clasifican y te encuentras un borrador de respuesta.',
      },
      {
        servicio: 'medida' as const,
        antes: 'Con un ',
        fuerte: 'programa a medida',
        despues: ', los pedidos de la web y los del mostrador se ven en la misma pantalla.',
      },
    ],
  },
  cierre: {
    titulo: 'Enséñanos tu web, o cuéntanos por qué no tienes',
    texto:
      'Repasamos contigo cómo te llegan hoy los pedidos y las consultas. Son 30 minutos y después te mandamos una hoja con lo que haríamos primero.',
  },
  escena: {
    rotulo: 'Ejemplo',
    // Los cinco datos que nombra el párrafo de presupuestos, como campos sueltos del formulario.
    presupuesto: ['Medidas', 'Material', 'Acabado', 'Fotos', 'Fecha'],
    pedido: {
      titulo: 'Tu pedido',
      producto: { nombre: 'Producto', valor: 'Mesa y dos sillas' },
      cantidad: 'Cantidad',
      envio: { nombre: 'Forma de envío', valor: 'A domicilio' },
      comentario: { nombre: 'Comentario', valor: '¿Podéis traerlo por la tarde?' },
      boton: 'Enviar pedido',
    },
    oficina: {
      titulo: 'Pedidos en la oficina',
      columnas: ['Producto', 'Envío', 'Pago'],
      filas: [
        { celdas: ['Mesa y dos sillas', 'A domicilio', 'Pagado'], estado: 'marcada' as const },
        { celdas: ['Estantería', 'En tienda', 'Pagado'] },
        { celdas: ['Escritorio', 'A domicilio', 'Pendiente'] },
        { celdas: ['Banco de madera', 'En tienda', 'Pagado'] },
      ],
    },
  },
});
