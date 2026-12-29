import { defineConfig } from 'astro/config';
import { titular, obligatorios } from './src/data/legal.js';

// Cuando haya dominio: SITE_URL=https://dominio.com npm run build
// Con él se generan la URL canónica y la imagen social absoluta.
const site = process.env.SITE_URL || undefined;
const faltan = obligatorios.filter((campo) => !titular[campo]);
if (site && faltan.length) {
  throw new Error(`Faltan datos legales en src/data/legal.js: ${faltan.join(', ')}`);
}

export default defineConfig({ site, devToolbar: { enabled: false } });
