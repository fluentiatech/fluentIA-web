// Ficha de Expedienta. Textos: docs/textos/expedienta.md, sin cambios.
//
// Dónde se procesan los datos y la demo en detalle no van.

const demo = {
  valor: 'demo-expedienta',
  ruta: '/contacto?necesidad=demo-expedienta#formulario',
};

const boton = 'Pide una demo de Expedienta';
const escrito = 'Escrito de contestación';
const fuentes = [`${escrito}, primera página`, 'Correo al cliente'];
// El párrafo que se marca en el documento de la escena.
const marcado = 'Se aportan las facturas y el libro registro del periodo requerido.';

export const textos = {
  nombre: 'Expedienta',
  titulo: 'Expedienta: consulta el archivo de tu asesoría | fluentIA',
  descripcion:
    'Pregunta a los expedientes, contratos y correos de tu despacho y abre el documento de donde sale la respuesta. Un producto de fluentIA. Pide una demo.',
  ruta: '/expedienta',
  demo,
  ejemplo: 'Ejemplo',
  cabecera: {
    titular: 'Pregunta a tu archivo y comprueba la fuente',
    texto:
      'Expedienta es un programa de fluentIA para asesorías y gestorías. Busca en los documentos del despacho, en la legislación y en los convenios, y te dice de dónde sale lo que responde.',
    boton,
    // Lámina.
    producto: 'Expedienta, un producto de fluentIA',
    escena: {
      pregunta: '¿Qué contestamos la última vez que nos requirieron el IVA?',
      // Lámina, desde aquí.
      preguntar: 'Preguntar',
      rotuloRespuesta: 'Respuesta',
      respuesta: 'Se contestó por escrito aportando las facturas y el libro registro, y se avisó al cliente por correo.',
      fuentes,
      documento: escrito,
      marcado,
    },
  },
  donde: {
    titulo: 'Cuatro sitios que hoy consultas por separado',
    sitios: [
      {
        pestana: 'Archivo',
        nombre: 'Tu archivo',
        texto: 'Expedientes, contratos, nóminas, escrituras y correo, también los documentos escaneados.',
      },
      {
        pestana: 'Norma',
        nombre: 'La legislación',
        texto:
          'Distingue las redacciones de un artículo por fechas, para consultar la que estaba vigente cuando ocurrió el asunto.',
      },
      { pestana: 'Convenio', nombre: 'Los convenios', texto: 'Los de los clientes del despacho, con sus tablas salariales.' },
      {
        pestana: 'Ayudas',
        nombre: 'Las ayudas públicas',
        texto:
          'Convocatorias con el plazo abierto que pueden encajar con un cliente. Esta consulta depende del plan que contrates.',
      },
    ] as const,
    // Lámina: lo que se ve dentro de cada carpeta.
    escenas: {
      ficheros: [
        { nombre: 'Contrato de arrendamiento', clase: 'Escaneado', usado: false },
        { nombre: 'Escritura de constitución', clase: 'PDF', usado: false },
        { nombre: escrito, clase: 'Página 1', usado: true },
        { nombre: 'Correo al cliente', clase: 'Correo', usado: false },
      ],
      redacciones: ['Redacción anterior', 'Vigente en la fecha del asunto', 'Redacción actual'],
      tabla: { columnas: ['Categoría', 'Salario base'], grupos: ['Grupo A', 'Grupo B', 'Grupo C'] },
      convocatoria: { nombre: 'Convocatoria abierta', sello: 'Plazo abierto' },
    },
  },
  como: {
    titulo: 'Primero la respuesta y al lado el documento',
    texto:
      'Escribes la pregunta como se la harías a un compañero. Expedienta contesta y enlaza el documento por la página que ha usado, o el artículo de la norma. Lo que dice tu expediente y lo que dice la ley aparecen por separado.',
    sinDato: 'Si no encuentra el dato en tu archivo, te lo dice.',
    // Lámina.
    escena: {
      documento: escrito,
      pagina: 'Primera página',
      marcado,
      expediente: { titulo: 'Tu expediente', fuente: fuentes[0] },
      ley: { titulo: 'La ley', fuente: 'El artículo, en la redacción vigente en la fecha del asunto' },
      pregunta: '¿Cuándo se firmó el anexo del local?',
      sinDato: 'No encuentro ese dato en tu archivo.',
    },
  },
  manos: {
    titulo: 'El criterio es del profesional',
    texto:
      'Expedienta no presenta impuestos, no tramita ante la Administración ni emite dictámenes. Tu programa de gestión sigue llevando la contabilidad y las nóminas. Expedienta trabaja a su lado, con acceso de lectura a las carpetas que decidas.',
    // Lámina: el mismo párrafo repartido en dos columnas.
    reparto: {
      expedienta: { titulo: 'Expedienta', lista: ['Busca', 'Enlaza la fuente', 'Lee las carpetas que decidas'] },
      despacho: {
        titulo: 'Tu despacho',
        lista: [
          'Presenta impuestos',
          'Tramita ante la Administración',
          'Emite dictámenes',
          'Lleva contabilidad y nóminas en tu programa de gestión',
        ],
      },
    },
  },
  quien: {
    titulo: 'Asesorías fiscales, laborales y contables, y gestorías',
    texto:
      'Resulta más útil cuando el archivo tiene años y varias personas necesitan consultarlo. Si tu despacho empieza ahora y tiene pocos expedientes, quizá todavía no te compense.',
  },
  cierre: {
    titulo: 'Trae a la demo una pregunta de esta semana',
    texto: 'Piensa en la última vez que tuviste que levantarte a preguntar por un expediente. Vemos contigo cómo se buscaría.',
    boton,
    // La segunda salida: las tareas del despacho que no cubre Expedienta.
    otra: {
      pregunta: '¿Necesitas otra cosa para el despacho?',
      texto: 'Ver tareas de asesoría que podemos automatizar',
      ruta: '/sectores/asesorias-y-gestorias',
    },
    // Lámina.
    nota: 'Tu pregunta de esta semana',
  },
};
