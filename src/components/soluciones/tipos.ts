// Lo que reciben los tres grupos de /soluciones: Pedido, Citas y Oficina.
import type { textos as Textos } from '../../data/textos/soluciones';
import type { Destinos } from '../../data/textos/tipos';

export interface PropsGrupo {
  id: string;
  titulo: string;
  problemas: (typeof Textos)['problemas'][number][];
  escenas: (typeof Textos)['escenas'];
  loResuelve: string;
  ejemplo: string;
  destinos: Destinos;
}
