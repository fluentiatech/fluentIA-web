// Ficha de Programas a medida. Textos: docs/textos/programas-a-medida.md, sin cambios.
// «escena» es la demostración de la lámina: siempre con su rótulo, sin nombres ni cantidades.
import { textosDe } from '../forma';

/** El artículo que acompaña a la ficha, solo en español. */
export const articulo = { texto: 'Leer: cinco motivos para un programa a medida', ruta: '/blog/software-a-medida-5-motivos' };

export const textos = textosDe({
  titulo: 'Programas a medida para tu gestión diaria | fluentIA',
  descripcion:
    'Partes de trabajo, control de pedidos o almacén en un programa hecho para tu negocio. Cuándo compensa y cuándo te basta con uno ya hecho.',
  cabecera: {
    titular: 'Un programa para lo que tu hoja de cálculo ya no aguanta',
    texto:
      'La hoja empezó siendo una lista. Ahora tiene pestañas, colores que solo entiende una persona y tres copias en el correo. Podemos convertir ese trabajo en un programa que use todo el equipo.',
  },
  compensa: {
    titulo: 'Antes de hacer un programa, comprueba si ya existe',
    si: {
      titulo: 'Compensa hacerlo si',
      lista: [
        'Varias personas tocan los mismos datos y se pisan.',
        'El trabajo pasa por papel, hoja y programa, y se escribe en los tres.',
        'Has probado programas del sector y tu equipo ha vuelto a la hoja.',
        'Si falta la persona que lleva la hoja, el trabajo se para.',
      ],
    },
    no: {
      titulo: 'Te basta con uno ya hecho si',
      lista: [
        'Necesitas contabilidad, nóminas o facturación corriente. Hay programas para eso y es mejor usarlos.',
        'La hoja la lleva una persona y le funciona.',
        'El programa que tienes ya lo hace y nadie lo ha configurado.',
      ],
    },
  },
  parte: {
    titulo: 'Un ejemplo: el parte de trabajo',
    texto:
      'El técnico abre el parte en el móvil, apunta las horas y el material, hace una foto y recoge la firma del cliente. La oficina lo recibe completo y puede preparar la factura con esos datos.',
    mas: 'Con la misma idea podemos hacer:',
    // El nombre lleva en el documento los dos puntos.
    lista: [
      { nombre: 'Control de pedidos:', texto: 'qué está pendiente, en preparación o enviado, y quién lo lleva.' },
      { nombre: 'Almacén:', texto: 'entradas, salidas y ubicación de cada referencia.' },
      { nombre: 'Inspecciones y revisiones:', texto: 'una lista de comprobación con fotos y fecha.' },
      { nombre: 'Zona de clientes:', texto: 'un sitio donde consultan sus documentos, pedidos o citas.' },
      { nombre: 'Resumen para dirección:', texto: 'los datos que hoy juntas a mano cada semana.' },
    ],
  },
  incluye: {
    titulo: 'Lo hacemos con quien lo va a usar',
    parrafos: [
      'Empezamos viendo la tarea en el puesto: la hoja, el papel y los atajos que se han ido inventando. Después construimos por partes y en cada una hay una demostración, para que tu equipo la pruebe y pida cambios.',
      'Pasamos los datos que ya tienes, decidimos contigo qué puede ver y cambiar cada persona, y enseñamos al equipo a usarlo. Si quieres que sigamos al cargo, el mantenimiento se contrata aparte.',
    ],
  },
  tuyo: {
    titulo: 'El programa es tuyo',
    texto:
      'Al terminar te entregamos el código. Los datos están en tus propias bases de datos, así que puedes seguir con nosotros o con otro equipo.',
  },
  conexiones: {
    titulo: 'El programa nuevo convive con los que ya tienes',
    lista: [
      { servicio: 'web' as const, antes: 'Los pedidos pueden llegar desde la ', fuerte: 'web', despues: '.' },
      { servicio: 'automatizacion' as const, antes: 'La ', fuerte: 'automatización', despues: ' pasa a facturación lo que se cierra.' },
      { servicio: 'ia' as const, antes: 'La ', fuerte: 'IA', despues: ' rellena la ficha a partir de un correo o un documento.' },
    ],
  },
  cierre: {
    titulo: 'Abre esa hoja de cálculo y enséñanosla',
    texto:
      'Con 30 minutos nos hacemos una idea de qué hace, quién la usa y dónde falla. Te respondemos con una hoja por escrito: lo que haríamos primero.',
  },
  escena: {
    rotulo: 'Ejemplo',
    hojas: ['trabajos.xlsx', 'trabajos (copia).xlsx', 'trabajos bueno.xlsx'],
    pantalla: {
      menu: ['Trabajos', 'Pedidos', 'Clientes'],
      titulo: 'Lista de trabajos',
      columnas: ['Trabajo', 'Responsable', 'Estado'],
      filas: [
        ['Montaje en casa del cliente', 'Taller', 'En preparación'],
        ['Revisión de la caldera', 'Técnico', 'Pendiente'],
        ['Entrega de la estantería', 'Reparto', 'Enviado'],
      ],
    },
    movil: {
      titulo: 'Parte de trabajo',
      trabajo: { nombre: 'Trabajo', valor: 'Revisión de la caldera' },
      horas: 'Horas',
      material: 'Material usado',
      foto: 'Foto',
      firma: 'Firma del cliente',
      boton: 'Enviar a la oficina',
    },
  },
});
