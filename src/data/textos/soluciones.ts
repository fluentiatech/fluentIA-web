// /soluciones. Textos: docs/textos/soluciones.md, sin cambios.
//
// soluciones-b.
import { RUTAS } from '../../lib/rutas';
import { textosDe } from './forma';

// En el índice va el nombre del documento; «encabezado» es el de la lámina, salvo el segundo.
const grupos = textosDe([
  { nombre: 'Pedidos y clientes', corto: 'Pedidos', ancla: 'pedidos', encabezado: 'Un pedido, de la bandeja de correo a tus programas' },
  { nombre: 'Citas y consultas', corto: 'Citas', ancla: 'citas', encabezado: 'Citas y consultas' },
  { nombre: 'Papeles y control', corto: 'Papeles', ancla: 'papeles', encabezado: 'La pantalla de la oficina' },
]);

const web = { servicio: 'web', nombre: 'Web y tienda', resto: '.' } as const;
const automatizacion = { servicio: 'automatizacion', nombre: 'Automatización', resto: '.' } as const;
const ia = { servicio: 'ia', nombre: 'IA', resto: '.' } as const;
const medida = { servicio: 'medida', nombre: 'Programas a medida', resto: '.' } as const;

const problemas = textosDe([
  {
    numero: 1,
    titulo: 'Copio a mano los pedidos que llegan por correo',
    texto:
      'Podemos hacer que cada correo se lea al llegar y que el pedido aparezca escrito en tu gestión. Si una referencia no existe, se aparta para que la mires.',
    resuelve: { ...ia, resto: ', que lee el correo, junto con Automatización, que lo apunta.' },
  },
  {
    numero: 2,
    titulo: 'El stock de la web no coincide con el de la tienda',
    texto:
      'Conectamos la tienda online con el programa del mostrador para que lean las mismas existencias. Una venta en cualquiera de los dos sitios descuenta la unidad en ambos.',
    resuelve: web,
  },
  {
    numero: 3,
    titulo: 'Cada presupuesto me cuesta varias llamadas',
    texto:
      'Un formulario puede pedir de una vez las medidas, el material, el acabado y las fotos. Si tus precios siguen una regla, la web puede dar un importe orientativo.',
    resuelve: web,
  },
  {
    numero: 4,
    titulo: 'Doy de alta al mismo cliente en tres sitios',
    texto:
      'Rellenas la ficha una vez y se crea en la facturación, en la agenda y en la carpeta de documentos. Si cambia el teléfono, se actualiza en los tres.',
    resuelve: automatizacion,
  },
  {
    numero: 5,
    titulo: 'Pierdo citas porque no puedo coger el teléfono',
    texto:
      'Tu cliente puede ver los huecos libres y reservar en la web mientras tú atiendes. La cita entra en la agenda que ya usas, si permite conectarse.',
    resuelve: web,
  },
  {
    numero: 6,
    titulo: 'La gente se olvida de la cita',
    texto:
      'Podemos mandar un recordatorio antes de la cita, con la opción de confirmar o cambiarla. Si alguien cancela, el hueco vuelve a quedar libre.',
    resuelve: automatizacion,
  },
  {
    numero: 7,
    titulo: 'Contesto las mismas preguntas cada día',
    texto:
      'Horario, dirección, si tenéis una talla, cómo va un pedido. La IA prepara la respuesta con tu información y tú decides cuáles pueden salir sin revisarlas.',
    resuelve: ia,
  },
  {
    numero: 8,
    titulo: 'Hay mensajes que se quedan sin contestar',
    texto:
      'Llegan por correo, por la web o por WhatsApp mientras estás con otra cosa. La IA puede leerlos y dejar un borrador de respuesta, y tú lo revisas antes de enviarlo.',
    resuelve: ia,
  },
  {
    numero: 9,
    titulo: 'Las facturas de proveedores se amontonan en el correo',
    texto:
      'La IA lee el PDF y prepara proveedor, fecha, importes y vencimiento. Tú compruebas los datos con la factura delante y das el visto bueno.',
    resuelve: ia,
  },
  {
    numero: 10,
    titulo: 'Los partes en papel llegan tarde y no se entienden',
    texto:
      'El técnico rellena el parte en el móvil, con fotos, material y firma. La oficina lo recibe al enviarlo y factura con esos datos.',
    resuelve: medida,
  },
  {
    numero: 11,
    titulo: 'Nadie sabe cuál es la hoja de cálculo buena',
    texto:
      'Pasamos los datos a un programa con una sola versión. Cada persona ve lo que le corresponde y queda anotado quién cambió qué.',
    resuelve: medida,
  },
  {
    numero: 12,
    titulo: 'Para saber cómo vamos tengo que juntar datos de varios sitios',
    texto:
      'Podemos reunir en una pantalla las ventas, los pedidos pendientes y las horas, tomados de los programas donde ya están. El informe del lunes deja de montarse a mano.',
    resuelve: medida,
  },
]);

export const textos = textosDe({
  titulo: 'Doce problemas del día a día y cómo resolverlos | fluentIA',
  descripcion:
    'Pedidos copiados a mano, stock que no coincide, citas que se pierden o partes en papel. Busca tu problema y mira qué podemos hacer.',
  ruta: RUTAS.soluciones.es,
  ejemplo: 'Ejemplo',
  loResuelve: 'Lo resuelve:',
  cabecera: {
    titular: 'Busca la tarea que te quita tiempo',
    texto:
      'Son doce problemas frecuentes en un negocio pequeño o mediano. En cada uno explicamos qué podemos hacer y qué servicio se encarga.',
  },
  // Lámina: «atajos» y los nombres cortos de la barra de móvil.
  atajos: 'Grupos de problemas',
  grupos,
  problemas,
  // Lámina: lo que se ve en cada escena.
  escenas: {
    correo: {
      titulo: 'Correo de pedido',
      productos: ['Mesa de roble', 'dos sillas'],
      cola: ', a domicilio.',
      campos: [
        { nombre: 'En tu gestión', valor: 'Apuntado', marcado: false },
        { nombre: 'Referencia antigua', valor: 'Apartada para mirar', marcado: true },
      ],
    },
    existencias: {
      titulo: 'Existencias',
      campos: [
        { nombre: 'En la web', valor: 'Disponible', marcado: false },
        { nombre: 'En el mostrador', valor: 'Disponible', marcado: false },
      ],
      nota: 'Una sola lista para los dos',
    },
    presupuesto: { titulo: 'Formulario de presupuesto', casillas: ['Medidas', 'Material', 'Acabado', 'Fotos'] },
    alta: {
      titulo: 'Ficha del cliente',
      campos: [
        { nombre: 'Facturación', valor: 'Creada', marcado: false },
        { nombre: 'Agenda', valor: 'Creada', marcado: false },
        { nombre: 'Documentos', valor: 'Creada', marcado: false },
      ],
    },
    reserva: {
      titulo: 'Reservar cita',
      huecos: [
        { texto: 'Ocupado', estado: 'ocupado' },
        { texto: 'Libre', estado: 'libre' },
        { texto: 'Elegido', estado: 'elegido' },
        { texto: 'Libre', estado: 'libre' },
      ],
    },
    // El mensaje del recordatorio es el del documento; la respuesta, de la lámina.
    recordatorio: { mensaje: 'Te esperamos mañana por la tarde. Responde Confirmo o Cambiar.', respuesta: 'Confirmo' },
    pregunta: { mensaje: '¿Tenéis mi talla?', respuesta: 'Respuesta preparada. Espera a que la revises.' },
    mensajes: {
      titulo: 'Sin contestar',
      campos: [
        { nombre: 'Mensaje', valor: 'Leído', marcado: false },
        { nombre: 'Borrador', valor: 'Preparado', marcado: false },
        { nombre: 'Respuesta', valor: 'Por revisar', marcado: true },
      ],
    },
    factura: [
      { nombre: 'Proveedor', valor: 'Leído', marcado: false },
      { nombre: 'Fecha', valor: 'Leída', marcado: false },
      { nombre: 'Importes', valor: 'Leídos', marcado: false },
      { nombre: 'Vencimiento', valor: 'Por comprobar', marcado: true },
    ],
    parte: [
      { nombre: 'Fotos', valor: 'Añadidas', marcado: false },
      { nombre: 'Material', valor: 'Anotado', marcado: false },
      { nombre: 'Firma', valor: 'Recogida en el móvil', marcado: false },
    ],
    version: [
      { nombre: 'Versión', valor: 'Una sola', marcado: false },
      { nombre: 'Último cambio', valor: 'Oficina', marcado: false },
      { nombre: 'Antes', valor: 'Técnico', marcado: false },
    ],
    panel: 'Ventas, pedidos pendientes y horas',
  },
  cierre: {
    titulo: '¿El tuyo no está en la lista?',
    texto:
      'Descríbelo como se lo contarías a un compañero. En 30 minutos vemos cómo lo haces hoy y después recibes una hoja con lo que haríamos primero.',
  },
});

/** El texto de cada enlace a /soluciones, el que fija el documento de la página que lo lleva. */
export const enlaces = {
  ruta: textos.ruta,
  pie: 'Problemas que resolvemos',
  servicios: 'Buscar entre doce problemas concretos',
  automatizacion: 'Buscar tu problema en la lista',
  ficha: 'Ver problemas concretos y cómo se resuelven',
};
