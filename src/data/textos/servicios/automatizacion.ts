// Ficha de Automatización. Textos: docs/textos/automatizacion.md, sin cambios.
// «escena» es la demostración de la lámina: siempre con su rótulo y sin datos inventados.
import { textosDe } from '../forma';

export const textos = textosDe({
  titulo: 'Automatizar pedidos, facturas y avisos | fluentIA',
  descripcion:
    'Pedidos, altas de clientes, facturas y recordatorios que pasan de un programa a otro sin copiarlos a mano. Cuéntanos cuál te quita más tiempo.',
  cabecera: {
    titular: 'Los datos del pedido se escriben una sola vez',
    texto: 'El cliente los escribe al pedir. Desde ahí, la automatización los lleva al albarán, a la factura y al aviso de envío.',
  },
  tareas: {
    titulo: 'Cuando pasa esto, se hace esto otro',
    cuando: 'Cuando…',
    puede: 'La automatización puede…',
    lista: [
      { cuando: 'Entra un pedido por la web', puede: 'Crearlo en tu gestión y avisar a quien lo prepara' },
      { cuando: 'Se firma un albarán', puede: 'Preparar la factura con sus datos para que la revises' },
      { cuando: 'Se acerca una cita', puede: 'Mandar un recordatorio y apuntar si el cliente la confirma o la cambia' },
      { cuando: 'Un cliente nuevo rellena el formulario', puede: 'Darlo de alta en la facturación y abrir su carpeta' },
      { cuando: 'Sale un envío', puede: 'Mandar al cliente el número de seguimiento' },
      { cuando: 'Llega una devolución', puede: 'Abrir la ficha, avisar al almacén y dejar pendiente el abono' },
      { cuando: 'Baja el stock de un producto', puede: 'Avisar a compras con la referencia y el proveedor' },
    ],
  },
  dudoso: {
    titulo: 'Lo dudoso se aparta y te avisa',
    parrafos: [
      'Un pedido puede traer una referencia que ya no existe o una dirección a medias. Para esos casos fijamos contigo qué se comprueba y quién recibe el aviso. El pedido queda apartado, con el motivo escrito, hasta que alguien lo resuelve.',
      'Cada paso queda anotado: qué entró, qué se hizo y a qué hora. Así se puede buscar qué ocurrió con un pedido concreto.',
    ],
  },
  incluye: {
    titulo: 'Primero dibujamos la tarea como la haces hoy',
    parrafos: [
      'Nos sentamos con quien la hace y apuntamos los pasos, las excepciones y los programas que intervienen. Muchas excepciones viven en la cabeza de una persona, y conviene escribirlas antes de automatizar.',
      'Con eso conectamos los programas, probamos con casos reales tuyos y te lo enseñamos por fases. Al terminar, queda funcionando y tu equipo sabe leer los avisos y qué hacer con ellos.',
    ],
  },
  aMano: {
    titulo: 'Hay tareas que no compensa automatizar',
    texto:
      'Si algo ocurre pocas veces al año o cambia en cada caso, suele salir mejor hacerlo a mano.',
  },
  conexiones: {
    titulo: 'De dónde vienen los datos y adónde van',
    lista: [
      { servicio: 'web' as const, antes: '', fuerte: 'Web y tienda', despues: ' le entrega los pedidos y las reservas.' },
      { servicio: 'ia' as const, antes: '', fuerte: 'IA', despues: ' lee lo que llega en un correo o en un documento y saca los datos.' },
      {
        servicio: 'medida' as const,
        antes: '',
        fuerte: 'Programas a medida',
        despues: ' guarda lo que no tiene sitio en tu gestión actual.',
      },
    ],
  },
  cierre: {
    titulo: '¿Qué copias hoy de una pantalla a otra?',
    texto:
      'Enséñanoslo en 30 minutos, en persona o a distancia. Después recibes una hoja por escrito con lo que automatizaríamos primero.',
  },
  escena: {
    rotulo: 'Ejemplo',
    campos: [
    { nombre: 'Producto', valor: 'Mesa y dos sillas' },
    { nombre: 'Entrega', valor: 'A domicilio' },
    { nombre: 'Aviso', valor: 'Por correo' },
    ],
    papeles: [
      { titulo: 'Pedido', nota: 'Lo escribe el cliente.' },
      { titulo: 'Albarán', nota: 'Sale con esos datos.' },
      { titulo: 'Factura', nota: 'Preparada para revisar.' },
    ],
    envio: { titulo: 'Aviso de envío', texto: 'Tu pedido ha salido:', marcas: ['mesa y dos sillas', 'a domicilio'] },
    gestion: {
      titulo: 'Tu gestión',
      columnas: ['Pedido', 'Entrega', 'Estado'],
      filas: [
        { celdas: ['Mesa y dos sillas', 'A domicilio', 'Apuntado solo'], estado: 'marcada' as const },
        { celdas: ['Estantería', 'En tienda', 'Entregado'] },
        { celdas: ['Escritorio', 'A domicilio', 'Apartado'], estado: 'fuera' as const },
        { celdas: ['Banco de madera', 'En tienda', 'Entregado'] },
      ],
    },
    apartado: 'Pedido apartado. La referencia no está en el catálogo. Revisar antes de preparar.',
    factura: { titulo: 'Factura', producto: 'Mesa y dos sillas', nota: 'Preparada para que la revises' },
    cliente: { titulo: 'Aviso al cliente', texto: 'Hemos recibido tu pedido. Te escribimos cuando salga.' },
  },
});
