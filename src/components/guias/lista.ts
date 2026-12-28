import { getCollection } from 'astro:content';
import { textos } from '../../data/textos/guias';

/** Las guías publicadas, en el orden del índice y cada una con su dirección. */
export async function listaDeGuias() {
  const entradas = (await getCollection('guias')).sort((a, b) => a.data.orden - b.data.orden);
  return entradas.map((entrada) => ({ ...entrada.data, ruta: `${textos.ruta}/${entrada.id}`, entrada }));
}
