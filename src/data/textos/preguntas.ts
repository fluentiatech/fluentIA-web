// «docs/textos/preguntas.md», tal cual. El componente las recibe por propiedades.
import { RUTAS } from '../../lib/rutas';
import { es } from './es';
import { textosDe } from './forma';

export const preguntas = textosDe({
  titulo: 'Lo que conviene saber antes de pedir el diagnóstico',
  lista: [
    {
      pregunta: '¿Cuánto cuesta?',
      respuesta:
        'Depende del trabajo, y se concreta después del diagnóstico, que es gratis. Influyen cuántos programas hay que conectar, cómo están los datos y cuántas personas lo van a usar. El presupuesto es cerrado y lo recibes por escrito. Como se avanza por fases, puedes empezar por una parte.',
    },
    {
      pregunta: '¿Cuánto se tarda?',
      respuesta:
        'Depende de la tarea, y se concreta a partir del diagnóstico. Conectar dos programas que ya permiten intercambiar datos lleva menos que hacer uno nuevo. También cuenta el tiempo que tu equipo tenga para probar cada fase.',
    },
    {
      pregunta: '¿Tengo que cambiar los programas que uso?',
      respuesta:
        'En principio, no: partimos de lo que ya tienes. Depende de si tu programa permite sacar y meter datos desde fuera. Si no lo permite, te lo contamos antes de empezar y vemos qué alternativas hay.',
    },
    {
      pregunta: '¿Cómo se conecta una cosa con otra?',
      respuesta:
        'Con una conexión que lee el dato en un programa y lo escribe en el siguiente. Un pedido de la web, por ejemplo, puede crear el albarán en tu gestión y avisar al almacén. La forma de hacerlo depende de lo que admita cada programa, y es de lo primero que miramos.',
    },
    {
      pregunta: '¿Qué pasa con mis datos y los de mis clientes?',
      respuesta:
        'Se guardan en tus propias bases de datos. Antes de empezar acordamos cuáles hacen falta y quién puede verlos, con más cuidado si son delicados, como los de salud. Si nos escribes por el formulario y al final no trabajamos juntos, tu petición se guarda 12 meses.',
    },
    {
      pregunta: '¿La IA va a contestar a mis clientes sin que yo lo vea?',
      respuesta:
        'Solo si tú lo decides. Lo habitual es empezar con borradores que aprueba una persona. Después puedes elegir qué respuestas, como el horario o la dirección, salen sin revisión.',
    },
    {
      pregunta: 'No sé qué necesito. ¿Puedo pedir el diagnóstico igualmente?',
      respuesta:
        'Sí, para eso está. Nos cuentas qué tarea te quita tiempo y nosotros vemos qué servicio encaja. No hace falta que prepares nada, aunque ayuda tener a mano la hoja, el correo o el programa del que hablas.',
    },
    {
      pregunta: '¿Trabajáis fuera de Albacete?',
      respuesta:
        'Sí, en toda España, en persona y a distancia. La charla del diagnóstico puede ser por llamada, por videollamada o en persona. En el resto del trabajo depende de la tarea: hay cosas que conviene ver en el taller o en el mostrador.',
    },
    {
      pregunta: '¿Qué pasa cuando me lo entregáis?',
      respuesta:
        'Queda funcionando y tu equipo aprende a usarlo, porque la formación va incluida. A partir de ahí el mantenimiento es opcional. Depende de si prefieres llevarlo tú o que sigamos nosotros.',
    },
  ],
  otra: '¿Tienes otra pregunta?',
  escribenos: 'Escríbenos',
  rutaContacto: RUTAS.contacto.es,
  diagnostico: es.diagnostico,
  /** El enlace que traen aquí desde /contacto y /como-trabajamos. */
  enlace: { texto: 'Leer las preguntas frecuentes', ruta: `${RUTAS.inicio.es}#preguntas` },
});
