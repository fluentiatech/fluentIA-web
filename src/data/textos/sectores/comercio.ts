// docs/textos/sector-comercio.md, sin cambios.
import { sectorDe } from '../forma';

export const comercio = sectorDe({
  ruta: '/sectores/comercio-y-artesanos',
  titulo: 'Comercio y artesanos: tienda, stock y pedidos | fluentIA',
  descripcion:
    'Stock compartido entre mostrador y web, encargos con sus medidas y devoluciones ordenadas. Lo que podemos automatizar en una tienda o un taller.',
  nombre: { lineas: ['Comercio y', 'artesanos'], ancho: 7.2 },
  titular: 'El mismo stock en el mostrador y en la web',
  entrada:
    'Para tiendas, talleres y artesanos que venden en persona, por internet o de las dos maneras. Si vendes la última pieza en la tienda, la web puede dejar de ofrecerla.',
  ejemplo: 'Ejemplo',
  loResuelve: 'Lo resuelve:',
  varios: { antes: 'Lo resuelven:', y: 'y' },
  // Lámina: los campos salen del «Al lado»; sus valores están por confirmar.
  escena: {
    tipo: 'ficha',
    titulo: 'Devolución',
    campos: [
      { nombre: 'Motivo', valor: 'Cambio de talla' },
      { nombre: 'Estado de la prenda', valor: 'Sin usar' },
      { nombre: 'Existencias', valor: 'Vuelve al stock' },
      { nombre: 'Devolución del dinero', valor: 'Abono pendiente' },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'Qué se puede quitar de en medio, de la apertura al cierre',
      tareas: [
        {
          titulo: 'Al abrir: los pedidos de la noche',
          texto:
            'Hoy abres los pedidos de la web y los copias en tu programa de gestión. La automatización puede crearlos allí cuando entran y avisar a quien los prepara.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'A media mañana: un cliente pregunta si queda una talla',
          texto:
            'Lo pregunta por WhatsApp mientras cobras a otro. La IA puede preparar la respuesta con las existencias reales, y tú la envías cuando termines.',
          servicio: 'ia',
        },
        {
          titulo: 'Por la tarde: una devolución',
          texto:
            'Hay que buscar el ticket, revisar la prenda, reponer la unidad y hacer el abono. Con una ficha de devolución, esos pasos quedan en orden y el stock se corrige al cerrarla.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'Al cerrar: qué hay que reponer',
          texto:
            'Podemos preparar una lista con lo que ha bajado del mínimo que tú marques, agrupada por proveedor. Tú quitas, añades y haces el pedido.',
          servicio: 'automatizacion',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'El presupuesto empieza con los datos completos',
      parrafos: [
        'Una lámpara, una mesa o un vestido no se venden con un botón de comprar. Hacen falta medidas, material, acabado y una fecha.',
        'La web puede pedirlos en orden y admitir fotos o un croquis. Si tus precios siguen una regla, también puede calcular un importe orientativo. El encargo te llega como una ficha de taller y al cliente le queda una copia de lo que ha pedido.',
      ],
      // Lámina.
      ficha: {
        tipo: 'ficha',
        titulo: 'Encargo',
        campos: [
          { nombre: 'Tipo de pieza', valor: 'Mesa' },
          { nombre: 'Medidas', valor: 'Largo, ancho y alto' },
          { nombre: 'Madera', valor: 'Roble' },
          { nombre: 'Acabado', valor: 'Aceite' },
          { nombre: 'Foto', valor: 'Foto adjunta' },
          { nombre: 'Estado', valor: 'Pendiente de confirmar' },
        ],
      },
      resuelve: 'web',
      modulo: 'web',
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'Puedes seguir en tu marketplace y tener también tu tienda',
          parrafos: [
            'Los pedidos de los dos sitios pueden acabar en la misma lista, siempre que la plataforma permita conectarse. Amazon y Etsy lo permiten, según tu plan o tu cuenta, y se comprueba antes de empezar.',
            {
              fuerte: 'Programas con los que se puede conectar.',
              texto: 'Por ejemplo, Shopify, WooCommerce y Holded. Depende de tu versión y de tu plan, y se comprueba antes de empezar.',
            },
          ],
        },
        {
          titulo: 'Empezaríamos por el stock',
          parrafos: [
            'Cuando las existencias están bien en un solo sitio, la tienda online, las devoluciones y las reposiciones se apoyan en ellas. Si trabajas por encargo, el primer paso suele ser el formulario de presupuesto.',
          ],
          ver: ['automatizacion', 'ia', 'medida'],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'Cuéntanos cómo apuntas hoy un pedido',
    texto:
      'Podemos verlo en tu tienda o por videollamada. Son 30 minutos, gratis, y después te mandamos una hoja con lo que haríamos primero.',
  },
});
