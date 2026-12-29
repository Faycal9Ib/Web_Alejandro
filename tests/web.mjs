// Uso: npm run build && npm test
import { chromium } from 'playwright-core';
import { preview } from 'astro';
import { existsSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { articulos } from '../src/data/articulos.js';

mkdirSync('capturas', { recursive: true });
const servidor = await preview({ root: '.', server: { port: 4391 }, logLevel: 'error' });
const base = 'http://localhost:4391';
const executablePath = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium', chromium.executablePath()].find((p) => p && existsSync(p));
const navegador = await chromium.launch({ executablePath });
const errores = [];

async function abrir(ruta, width, height = 900) {
  const ctx = await navegador.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errores.push(e.message));
  p.on('response', (r) => r.status() >= 400 && errores.push(`${r.status()} ${r.url()}`));
  await p.goto(base + ruta);
  return p;
}

try {
  const rutas = ['/', '/aviso-legal/', '/privacidad/', ...articulos.map((a) => `/journal/${a.slug}/`)];
  await Promise.all(rutas.flatMap((ruta) => [320, 390, 768, 1024, 1440, 1920].map(async (w) => {
    const p = await abrir(ruta, w);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Desborda ${ruta} a ${w}px`);
    assert.equal(await p.locator('h1').count(), 1);
    if (ruta === '/') {
      await p.evaluate(async () => {
        document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
        await document.fonts.ready;
        await Promise.all([...document.images].map((i) => i.decode()));
      });
      if ([390, 768, 1440].includes(w)) await p.screenshot({ path: `capturas/portada-${w}.png` });
      if ([390, 1440].includes(w)) {
        await p.addStyleTag({ content: '.cabecera,.fija{position:static!important}' });
        await p.screenshot({ path: `capturas/completa-${w}.png`, fullPage: true });
      }
    } else if (w === 1440 && /liderar|aviso/.test(ruta)) await p.screenshot({ path: `capturas/${ruta.split('/').at(-2)}.png` });
    await p.context().close();
  })));

  const p = await abrir('/', 1440);
  const internos = await p.locator('a[href^="/#"], a[href^="#"]').evaluateAll((as) => as.map((a) => a.hash.slice(1)));
  for (const id of internos) assert.equal(await p.locator(`[id="${id}"]`).count(), 1, `Ancla rota: ${id}`);
  await p.locator('[data-copiar]').click();
  await p.locator('.aviso', { hasText: 'copiada' }).waitFor({ timeout: 5000 });
  assert.equal(await p.evaluate(() => navigator.clipboard.readText()), 'info@votumlabs.com');

  // Franjas: al abrir una se cierra la otra, y siempre queda una abierta en escritorio.
  for (const id of ['charla', 'socio', 'compra', 'compra', 'consultoria']) {
    await p.locator(`.franja-${id} summary`).click();
    assert.equal(await p.locator('.franja[open]').count(), 1);
    assert.ok(await p.locator(`.franja-${id} .boton`).isVisible());
    await p.locator('#colaborar').screenshot({ path: `capturas/franja-${id}.png` });
  }

  const m = await abrir('/', 390);
  await m.locator('.menu-movil summary').click();
  await m.locator('.menu-movil a', { hasText: 'Trayectoria' }).click();
  assert.equal(await m.locator('.menu-movil').getAttribute('open'), null);
  assert.equal(new URL(m.url()).hash, '#trayectoria');

  // La política afirma que no se guarda nada en el navegador: comprobarlo.
  assert.deepEqual(await p.context().cookies(), []);
  assert.equal(await p.evaluate(() => localStorage.length + sessionStorage.length), 0);

  assert.deepEqual(errores, []);
  console.log('Todo correcto: 7 páginas en 6 anchos, imágenes, anclas, franjas, copiar correo, menú móvil y sin cookies.');
} finally {
  await navegador.close();
  await servidor.stop();
}
