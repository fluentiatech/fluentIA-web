// Lo que los componentes reciben por propiedades, sin atarse a un idioma.
export type Servicio = 'web' | 'automatizacion' | 'ia' | 'medida';

export interface Diagnostico {
  boton: string;
  ruta: string;
}

/** A dónde lleva cada servicio y cómo se llama su enlace. */
export type Destinos = Record<Servicio, { ruta: string; ver: string }>;

/** Además, cada servicio con su nombre, para decir quién resuelve una tarea. */
export type DestinosConNombre = Record<Servicio, { nombre: string; ruta: string; ver: string }>;

export interface Enlace {
  texto: string;
  ruta: string;
}

export interface HojaRecibida {
  titulo: string;
  lineas: string[];
  rotulo: string;
}

/** Los enlaces a páginas que quizá no existan en un idioma: sin enlace, no se pinta nada. */
export interface EnlacesOpcionales {
  nosotros?: Enlace;
  solucionesServicios?: Enlace;
  solucionesAutomatizacion?: Enlace;
  solucionesFicha?: Enlace;
  articuloWeb?: Enlace;
  articuloMedida?: Enlace;
}
