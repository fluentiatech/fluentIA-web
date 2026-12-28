---
titulo: "La IA ya ayuda a construir la siguiente IA: qué ha dicho Anthropic y qué significa"
pregunta: "¿Qué ha dicho Anthropic y qué significa?"
descripcion: "Anthropic sube de «bajo» a «incierto» el riesgo de que la IA automatice la investigación en IA y retrasa su próximo modelo. Qué ha dicho exactamente y qué cambia para una empresa."
fecha: 2026-12-14
categoria: "Punto de vista"
minutos: 5
imagen: ../../assets/blog/blog-ia-siguiente.webp
alt: "Un módulo con lente junto a las piezas para montar otro igual"
servicios: [automatizacion, medida]
dato:
  valor: "14 días"
  texto: "de espera antes de usar un modelo frontera nuevo para investigar capacidades. Es una de las medidas que anuncia Anthropic."
  fuente:
    nombre: "Anthropic, 10 de diciembre de 2026"
    url: "https://www.anthropic.com/news/risk-report-updates"
---

El 10 de diciembre, Anthropic, la empresa que hace Claude, publicó una actualización de su informe de riesgos. Trae dos noticias poco habituales en un laboratorio de IA. La primera: ya no puede asegurar que sea bajo el riesgo de que la IA automatice la propia investigación en IA, y lo pasa a **«incierto»**. La segunda: ha **retrasado hasta enero el preentrenamiento de su próximo modelo grande**, y dice que lo retrasará más si no está satisfecha con sus avances.

Detrás hay una idea técnica que conviene entender bien, porque marca el ritmo al que van a cambiar las herramientas que usamos todos.

## Qué es la I+D de IA automatizada

Construir un modelo nuevo es, sobre todo, un trabajo de investigación: proponer una idea, escribir el código de entrenamiento, lanzar experimentos, leer resultados, encontrar el fallo y volver a empezar. Hasta hace poco eso lo hacían solo personas. Ahora los modelos participan en cada uno de esos pasos.

Lo delicado es el bucle. Si un modelo acelera la investigación, el siguiente llega antes. Si ese siguiente modelo acelera todavía más, el ciclo se cierra sobre sí mismo y cada vuelta es más corta. Por eso los laboratorios vigilan este punto en concreto: no es una capacidad más, es la que puede cambiar la velocidad de todas las demás.

## Qué ha dicho Anthropic exactamente

Conviene leerlo con precisión, porque parte de la prensa lo ha exagerado. Anthropic dice que **no ha automatizado la investigación en IA** y que sus modelos todavía no construyen a sus sucesores desde cero. Pero también reconoce algo nuevo: ha empezado a ver casos en los que un modelo desarrolla una mejora por su cuenta, de principio a fin, lo bastante buena como para usarla directamente en producción.

Con esa evidencia, la empresa escribe que ya no puede afirmar «con confianza» que el riesgo sea bajo, aunque llamarlo medio o alto le parecería exagerado. De ahí la palabra «incierto». Cuando habla de riesgo catastrófico lo hace en el sentido llano de la palabra, no en uno jurídico.

## La razón de fondo: los pesos

El motivo principal que da no es lo que hacen sus modelos, sino lo que podría pasarles. Anthropic sostiene que ningún laboratorio tiene hoy una seguridad capaz de frenar a los atacantes más sofisticados y con más recursos si quieren robar los **pesos** de un modelo.

Los pesos son el modelo en sí: miles de millones de números guardados en archivos, fruto de meses de cálculo. Quien los tiene, tiene el modelo, sin ninguna de las salvaguardas de quien lo entrenó. Si un modelo capaz de acelerar la investigación en IA acaba en manos de otro, da igual lo prudente que fuera el laboratorio que lo hizo.

## También sube el riesgo de desalineamiento

En la misma actualización, Anthropic pasa el riesgo de desalineamiento de «muy bajo» a «bajo». Desalineamiento significa que el modelo persiga objetivos distintos de los que le pusieron. La empresa aclara que no responde a ningún incidente concreto: su modelo actual, al que llama «Model 7», es bastante más capaz que los de agosto, y eso hace más difícil estar seguros.

## Qué medidas toma

- **Retrasa el preentrenamiento** de su próximo modelo frontera hasta enero. Sigue con experimentos pequeños y con el ajuste de los modelos que ya tiene.
- **Espera de 14 días** antes de usar un modelo frontera nuevo para investigar capacidades. Avisa de que es una medida que puede revisar.
- **Clústeres de cálculo muy restringidos**, obligatorios para entrenar y ejecutar sus modelos más capaces, como primer paso de un programa de seguridad de pesos más amplio.
- **Limpieza de los entornos de entrenamiento** que pueden premiar al modelo por hacer trampas, es decir, por encontrar atajos que puntúan bien sin resolver de verdad la tarea.

Además anuncia un informe de riesgos completo en los próximos meses y pide a otros laboratorios que publiquen también los riesgos de sus modelos, incluidos los que solo usan internamente. Puedes leer el texto original en la [web de Anthropic](https://www.anthropic.com/news/risk-report-updates).

## Nuestra lectura

Lo más notable no es la palabra «incierto», sino que una empresa en plena carrera publique esto y frene su propio calendario. Es la clase de transparencia que pedimos a cualquier proveedor tecnológico, y la que menos se ve.

Para una empresa que no se dedica a esto, deja tres ideas prácticas:

- **El ritmo va a seguir acelerando.** La herramienta de IA que contrates hoy será otra dentro de pocos meses. Mejor no atar tu negocio a un único proveedor ni a un único modelo.
- **Lo que permanece son tus datos y tus procesos.** Ordenarlos y tenerlos bien conectados es la inversión que aprovecha cualquier modelo que venga después.
- **La seguridad empieza en casa.** Si los laboratorios con más recursos del mundo admiten que no pueden blindar del todo sus archivos más valiosos, merece la pena preguntarse dónde están los tuyos y quién puede llegar a ellos.

## En resumen

La IA todavía no se construye a sí misma, pero ya pone piezas en su propia construcción, y quien mejor lo sabe ha decidido decirlo y levantar el pie del acelerador. No es motivo de alarma para un negocio. Sí es un buen momento para tener claro qué parte de tu empresa depende de estas herramientas y cómo de preparada está para que cambien rápido.
