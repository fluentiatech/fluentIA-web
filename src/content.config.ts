// Publicar un artículo es añadir su fichero en «content/blog» y su ilustración en «assets/blog».
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { esquemaBlog } from './lib/esquema-blog';
import { esquemaGuia } from './lib/esquema-guia';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) => esquemaBlog(image),
});

const guias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guias' }),
  schema: ({ image }) => esquemaGuia(image),
});

export const collections = { blog, guias };
