import { defineConfig } from 'astro/config';

// Cuando haya dominio: SITE_URL=https://dominio.com npm run build
// Con él se generan la URL canónica y la imagen social absoluta.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  devToolbar: { enabled: false },
});
