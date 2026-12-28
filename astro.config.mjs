import { existsSync } from 'node:fs';
import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { exigirEnvio } from './src/lib/envio';
import { envioSimulado } from './src/lib/envio-simulado';
import { RUTAS } from './src/lib/rutas';
import { SITIO } from './src/lib/seo';

// Envío simulado en «dev» y en «preview»: «bypass» contesta él y el destino no se llega a usar.
const proxy = { '^/_simulado/': { target: 'http://127.0.0.1:9', bypass: envioSimulado } };

const CONFIRMACIONES = Object.values(RUTAS.recibido);

/** La dirección de siempre, «/sitemap.xml», con lo mismo que genera Astro en «sitemap-0.xml». */
const sitemapXml = {
  name: 'sitemap-xml',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (existsSync(new URL('sitemap-1.xml', dir))) throw new Error('El sitemap tiene varios trozos: /sitemap.xml saldría incompleto.');
      await copyFile(new URL('sitemap-0.xml', dir), new URL('sitemap.xml', dir));
    },
  },
};

export default defineConfig({
  site: SITIO,
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 4321 },
  // Si el puerto está ocupado, que falle en lugar de cambiarlo: las pruebas apuntan a él.
  vite: { server: { strictPort: true, proxy }, preview: { strictPort: true, proxy } },
  // La confirmación, en ningún idioma, es una página que haya que encontrar.
  integrations: [exigirEnvio(), sitemap({ filter: (pagina) => !CONFIRMACIONES.includes(new URL(pagina).pathname) }), sitemapXml],
});
