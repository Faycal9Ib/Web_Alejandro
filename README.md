# Web de Alejandro Martí

Web para presentar a Alejandro Martí como consultor, inversor y conferenciante. Estática, hecha con [Astro](https://astro.build). Sin cookies, sin analítica y sin servicios externos.

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
npm run demo     # genera docs/, la versión para enseñar en GitHub Pages (sin indexar)
npm test         # pruebas en Chromium sobre dist/ (capturas en capturas/)
```

Con dominio definitivo, compilar con `SITE_URL=https://dominio.com npm run build` para generar la URL canónica y la imagen social. Falla a propósito si faltan datos en `src/data/legal.js`.

## Dónde se edita

| Archivo | Contenido |
|---|---|
| `src/data/sitio.js` | Contacto, empresas, cifras, trayectoria y prensa |
| `src/data/articulos.js` | Artículos de la sección Ideas |
| `src/pages/index.astro` | Portada y biografía |
| `src/data/legal.js` | Datos del titular para el aviso legal y la privacidad |
| `src/styles/global.css` | Diseño |

## Fotos

Guardar el original en `src/fotos/` con uno de estos nombres (jpg, png o webp). Al compilar se optimiza y aparece en su sección; sin archivo, el hueco no se ve.

- `ponencia`: en «Charlas».
- `running`: en «Sobre mí».

Solo fotos enviadas por Alejandro y con permiso del fotógrafo y de quien aparezca.

## Pendiente de validar por Alejandro

- Formas de colaborar (charla, asesoría, socio y compra), textos para pequeñas empresas y títulos de las charlas: son propuestas. También los eventos citados (BIOSPAIN, WaykUP y AJE).
- Cargo: usamos CEO, como LinkedIn, Cesgar y Madrid Actual (diciembre de 2026). votumlabs.com y otros medios dicen CoCEO, junto a Borja Vera.
- RUMM: figura como cofundador. El borrador decía también CFO, sin otra fuente.
- Cifras: ronda de 1,2 M€ (otra fuente dice 1,1) y más de 2.000 farmacias (otra dice más de 700).
- Año de fundación: la prensa dice 2021; LinkedIn, junio de 2020.
- Los cuatro artículos son propuestas escritas por una IA en primera persona.
- Correo de contacto: ahora es el corporativo, `info@votumlabs.com`.
- Uso de los logos de Votum Labs, RUMM e Il Marchigiano.
- Datos del titular y revisión de los textos legales por una asesoría. Si el titular no es Votum Labs, usar un correo que no sea el de la empresa.
