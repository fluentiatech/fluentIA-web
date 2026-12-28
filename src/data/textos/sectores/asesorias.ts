// docs/textos/sector-asesorias.md, sin cambios en sus textos. La banda de guías añade los resúmenes y «Ver todas las
// guías», que pone la página.
// Expedienta es un producto propio de fluentIA: ni cliente ni caso.
import { textos as expedienta } from '../expedienta';
import type { TextosSector } from './tipos';

export const asesorias: TextosSector = {
  ruta: '/sectores/asesorias-y-gestorias',
  titulo: 'Asesorías y gestorías: expedientes y documentos | fluentIA',
  descripcion:
    'Expedienta, nuestro producto para consultar el archivo del despacho, y las tareas de documentación, plazos y correo que podemos automatizar.',
  nombre: { lineas: ['Asesorías y', 'gestorías'], ancho: 7.5 },
  titular: 'Encuentra el expediente sin preguntar quién lo llevó',
  entrada:
    'Para eso hicimos Expedienta, un producto propio que busca en los documentos de tu despacho y te enseña de dónde sale cada respuesta.',
  enlaceCabecera: { texto: 'Conocer Expedienta', ruta: expedienta.ruta },
  ejemplo: 'Ejemplo',
  loResuelve: 'Lo resuelve:',
  varios: { antes: 'Lo resuelven:', y: 'y' },
  bandas: [
    {
      tipo: 'notas',
      carpeta: true,
      titulo: 'Lo que se pregunta en voz alta en una asesoría',
      notas: [
        {
          titulo: '«¿Quién llevó este asunto?»',
          parrafos: ['Quien tramitó el expediente lo encuentra. Los demás necesitan recordar el cliente, el año y el nombre de la carpeta.'],
        },
        {
          titulo: '«¿Qué contestamos la otra vez?»',
          parrafos: ['El requerimiento se parece a otro ya resuelto, pero el escrito está en el correo de un compañero.'],
        },
        {
          titulo: '«¿Qué norma estaba vigente entonces?»',
          parrafos: ['Un despido o una declaración de hace años se revisa con la redacción de aquella fecha.'],
        },
      ],
      pie: 'Expedienta está pensado para estas tres.',
    },
    {
      tipo: 'ficha',
      titulo: 'Preguntas con tus palabras y compruebas el documento',
      parrafos: [
        'Busca en expedientes, contratos, escrituras y correo, y también en legislación y convenios. La respuesta trae su fuente para que la abras antes de firmar. Tu programa de contabilidad, impuestos y nóminas sigue haciendo su trabajo.',
      ],
      enlace: { texto: 'Ver qué hace Expedienta', ruta: expedienta.ruta },
    },
    {
      tipo: 'tareas',
      titulo: 'Otras tareas del despacho que podemos automatizar',
      tareas: [
        {
          titulo: 'La documentación que falta',
          texto: 'El cliente recibe la lista de lo que tiene que enviar y un recordatorio de lo pendiente. Tú ves qué ha llegado.',
          servicio: 'automatizacion',
        },
        {
          titulo: 'Las facturas que manda el cliente',
          texto: 'La IA lee cada una y prepara los datos para que los revises antes de contabilizar.',
          servicio: 'ia',
        },
        { titulo: 'El correo del despacho', texto: 'Se clasifica por cliente y por asunto, y llega a quien lo lleva.', servicio: 'ia' },
        {
          titulo: 'Los vencimientos',
          texto: 'Un aviso para el responsable y otro para el cliente, con lo que falta en cada caso.',
          servicio: 'automatizacion',
        },
        { titulo: 'Una zona para clientes', texto: 'Un sitio donde suben documentos y descargan los suyos.', servicio: 'medida' },
        {
          titulo: 'Las altas de clientes nuevos',
          texto: 'Un formulario en la web recoge los datos y abre la ficha.',
          servicio: 'web',
          tambien: 'automatizacion',
        },
      ],
    },
  ],
  guias: {
    titulo: 'Para leer antes de decidir',
    lista: [
      { texto: 'IA para asesorías', ruta: '/guias/ia-para-asesorias' },
      { texto: 'IA y RGPD en el despacho', ruta: '/guias/ia-rgpd-asesorias' },
      { texto: 'Software para asesorías', ruta: '/guias/software-para-asesorias' },
    ],
  },
  cierre: {
    titulo: 'Expedienta o una tarea concreta',
    texto:
      'Si te interesa el producto, pide una demo desde su página. Si lo que te pesa es recoger documentación o el correo, cuéntanoslo en 30 minutos y te mandamos una hoja con lo que haríamos primero.',
    enlace: { texto: 'Pedir una demo de Expedienta', ruta: expedienta.demo.ruta },
  },
};
