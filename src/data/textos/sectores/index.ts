// Las cuatro, en el orden del pie. «documento» es el sufijo de docs/textos/sector-*.md y de sus ilustraciones.
import { asesorias } from './asesorias';
import { citas } from './citas';
import { comercio } from './comercio';
import { industria } from './industria';
import type { TextosSector } from './tipos';

export const sectores: { documento: 'comercio' | 'industria' | 'citas' | 'asesorias'; textos: TextosSector }[] = [
  { documento: 'comercio', textos: comercio },
  { documento: 'industria', textos: industria },
  { documento: 'citas', textos: citas },
  { documento: 'asesorias', textos: asesorias },
];
