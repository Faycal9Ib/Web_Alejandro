// Genera docs/: copia de dist/ con rutas relativas para enseñarla en GitHub Pages.
// Uso: npm run demo. Pide a los buscadores que no la indexen.
import { cpSync, readFileSync, writeFileSync, renameSync, rmSync, globSync } from 'node:fs';

// Dirección donde se verá; hace falta para la imagen que muestra WhatsApp al pegar el enlace.
const url = process.env.DEMO_URL || 'https://faycal9ib.github.io/Web_Alejandro/';

rmSync('docs', { recursive: true, force: true });
cpSync('dist', 'docs', { recursive: true });
renameSync('docs/_astro', 'docs/assets');
// La página 404 necesita rutas absolutas y robots.txt solo cuenta en la raíz del dominio.
for (const f of ['404.html', 'robots.txt']) rmSync(`docs/${f}`, { force: true });
writeFileSync('docs/.nojekyll', '');

for (const f of globSync('docs/**/*.html')) {
  const sube = '../'.repeat(f.split(/[\\/]/).length - 2);
  // Cada página calcula su propia URL absoluta para og:url y canonical.
  const ruta = f.replace(/^docs\//, '').replace(/index\.html$/, '');
  const paginaUrl = url + ruta;
  const social = url + 'img/social-v3.jpg';
  const metaOg = [
    `<meta name="robots" content="noindex, nofollow">`,
    `<link rel="canonical" href="${paginaUrl}">`,
    `<meta property="og:url" content="${paginaUrl}">`,
    `<meta property="og:image" content="${social}">`,
    `<meta property="og:image:secure_url" content="${social}">`,
    `<meta property="og:image:type" content="image/jpeg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="1200">`,
    `<meta name="twitter:image" content="${social}">`,
  ].join('');
  const html = readFileSync(f, 'utf8')
    .replaceAll('/_astro/', '/assets/')
    .replace(/(src|href)="\/(?!\/)([^"]*)"/g, (_, a, r) => `${a}="${sube + r || './'}"`)
    .replace(/(srcset)="([^"]*)"/g, (_, a, v) => `${a}="${v.replace(/(^|,\s*)\//g, `$1${sube}`)}"`)
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">${metaOg}`);
  if (!html.includes('noindex')) throw new Error(`Sin noindex: ${f}`);
  writeFileSync(f, html);
}
for (const f of globSync('docs/assets/*.css')) writeFileSync(f, readFileSync(f, 'utf8').replaceAll('/_astro/', './'));
console.log('Demo lista en docs/');
