// Genera docs/: copia de dist/ con rutas relativas para enseñarla en GitHub Pages.
// Uso: npm run demo. Pide a los buscadores que no la indexen.
import { cpSync, readFileSync, writeFileSync, renameSync, rmSync, globSync } from 'node:fs';

// Dirección donde se verá; hace falta para la imagen que muestra WhatsApp al pegar el enlace.
const url = process.env.DEMO_URL || 'https://thothalpha.github.io/Web_Alejandro/';

rmSync('docs', { recursive: true, force: true });
cpSync('dist', 'docs', { recursive: true });
renameSync('docs/_astro', 'docs/assets');
// La página 404 necesita rutas absolutas y robots.txt solo cuenta en la raíz del dominio.
for (const f of ['404.html', 'robots.txt']) rmSync(`docs/${f}`, { force: true });
writeFileSync('docs/.nojekyll', '');

for (const f of globSync('docs/**/*.html')) {
  const sube = '../'.repeat(f.split(/[\\/]/).length - 2);
  const html = readFileSync(f, 'utf8')
    .replaceAll('/_astro/', '/assets/')
    .replace(/(src|href)="\/(?!\/)([^"]*)"/g, (_, a, ruta) => `${a}="${sube + ruta || './'}"`)
    .replace(/(srcset)="([^"]*)"/g, (_, a, v) => `${a}="${v.replace(/(^|,\s*)\//g, `$1${sube}`)}"`)
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="robots" content="noindex, nofollow">')
    .replace('</head>', `<meta property="og:image" content="${url}img/social.jpg"></head>`);
  if (!html.includes('noindex')) throw new Error(`Sin noindex: ${f}`);
  writeFileSync(f, html);
}
for (const f of globSync('docs/assets/*.css')) writeFileSync(f, readFileSync(f, 'utf8').replaceAll('/_astro/', './'));
console.log('Demo lista en docs/');
