// docs/textos/sector-industria.md, sin cambios.
// Conexión con máquinas y servidores del cliente.
import { sectorDe } from '../forma';

export const industria = sectorDe({
  ruta: '/sectores/industria',
  titulo: 'Industria: partes, albaranes y producción | fluentIA',
  descripcion:
    'Partes de trabajo en el móvil, albaranes conectados con la factura y paradas de máquina registradas. Qué podemos automatizar en una fábrica o un taller.',
  nombre: { lineas: ['Industria'], ancho: 6.9 },
  titular: 'El parte de trabajo llega a la oficina sin pasarlo a limpio',
  entrada: 'Para fábricas, talleres e instaladoras donde la producción se apunta en papel y alguien la teclea después.',
  ejemplo: 'Ejemplo',
  loResuelve: 'Lo resuelve:',
  varios: { antes: 'Lo resuelven:', y: 'y' },
  // Lámina.
  escena: {
    tipo: 'parte',
    hojas: [
      {
        titulo: 'En papel',
        campos: [
          { nombre: 'Orden', valor: 'La actual' },
          { nombre: 'Operación', valor: 'Montaje', tachado: 'Corte' },
          { nombre: 'Material', valor: 'Tornillos', tachado: 'Tuercas' },
          { nombre: 'Incidencia', valor: 'Falta pieza' },
          { nombre: 'Firma', valor: 'Operario' },
        ],
      },
      {
        titulo: 'En la tableta',
        campos: [
          { nombre: 'Orden', valor: 'La actual' },
          { nombre: 'Operación', valor: 'Montaje' },
          { nombre: 'Material', valor: 'Tornillos' },
          { nombre: 'Incidencia', valor: 'Falta pieza' },
          { nombre: 'Firma', valor: 'Operario' },
        ],
      },
    ],
  },
  bandas: [
    {
      tipo: 'tareas',
      titulo: 'Sigue una orden de fabricación y verás dónde se copia',
      rotulos: { hoy: 'Lo que suele pasar:', texto: 'Lo que podemos hacer:' },
      tareas: [
        {
          titulo: 'Pedido del cliente',
          hoy: 'Llega en un PDF y alguien lo teclea',
          texto: 'Leerlo y preparar las líneas para que las revises',
          servicio: 'ia',
        },
        {
          titulo: 'Orden de trabajo',
          hoy: 'Se imprime, y si cambia hay dos versiones en planta',
          texto: 'Mostrarla en una pantalla con la versión en vigor',
          servicio: 'medida',
        },
        {
          titulo: 'Parte de trabajo',
          hoy: 'Se rellena al final del turno, de memoria',
          texto: 'Apuntar horas y material al acabar cada operación',
          servicio: 'medida',
        },
        {
          titulo: 'Hoja de control de calidad',
          hoy: 'Se archiva en una carpeta y cuesta encontrarla',
          texto: 'Guardarla con sus fotos junto a la orden y el lote',
          servicio: 'medida',
        },
        {
          titulo: 'Albarán',
          hoy: 'Se firma en papel y vuelve días después',
          texto: 'Firmarlo en el móvil y preparar la factura',
          servicio: 'automatizacion',
          tambien: 'medida',
        },
      ],
    },
    {
      tipo: 'ficha',
      titulo: 'La avería se apunta delante de la máquina',
      parrafos: [
        'El operario puede elegir la máquina, describir el fallo y adjuntar una foto. Mantenimiento puede recibir el aviso y anotar qué hizo y qué pieza cambió.',
        'Con ese historial se puede consultar cuántas veces ha parado una máquina y por qué. Las revisiones periódicas pueden avisar cuando toca hacerlas.',
        'También podemos conectar la máquina para que el programa recoja sus datos sin que nadie los apunte. Depende de la máquina y de lo que permita leer, y es de lo primero que miramos.',
      ],
      // Lámina: el aviso del «Al lado», en campos.
      ficha: {
        tipo: 'ficha',
        titulo: 'Aviso de avería',
        campos: [
          { nombre: 'Máquina', valor: 'Prensa parada' },
          { nombre: 'Fallo', valor: 'Pierde aceite por el lateral' },
          { nombre: 'Foto', valor: 'Foto adjunta' },
          { nombre: 'Avisado', valor: 'Mantenimiento' },
        ],
      },
    },
    {
      tipo: 'notas',
      notas: [
        {
          titulo: 'Montajes, reparaciones e instalaciones',
          parrafos: [
            'El técnico puede llevar en el móvil la orden, la dirección y el material previsto. Al acabar recoge la firma y envía el parte. Si trabaja en sitios con mala cobertura, lo tenemos en cuenta desde el principio para que pueda rellenarlo y enviarlo después.',
          ],
        },
        {
          titulo: 'El ERP se queda, si hace su trabajo',
          parrafos: [
            'Podemos tomar de él las órdenes, los artículos y los clientes, y devolverle horas, consumos y albaranes. SAP Business One, Business Central, Odoo, Sage 200 y a3ERP, por ejemplo, permiten conectarse. Depende de tu versión y de tu licencia, y es de lo primero que miramos.',
            'Un programa a medida se puede instalar en los servidores de tu empresa.',
          ],
          ver: ['medida'],
        },
        {
          titulo: 'Una sección o un solo papel',
          parrafos: [
            'Cambiar la planta entera de golpe es arriesgado. Empezaríamos por el papel que más veces se vuelve a teclear, por ejemplo el parte o el albarán, y en una sola sección. Quien lo rellena lo prueba en la demostración y dice qué sobra.',
          ],
          ver: ['automatizacion', 'ia', 'web'],
        },
      ],
    },
  ],
  cierre: {
    titulo: 'Tráenos un parte rellenado de ayer',
    texto:
      'Con ese papel delante, en 30 minutos vemos qué se copia, quién lo hace y dónde se pierden datos. Después recibes una hoja por escrito con lo que haríamos primero.',
  },
});
