# Web de Alejandro Martí

Web personal estática hecha con [Astro](https://astro.build). Sin cookies, sin analítica y sin servicios externos.

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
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

## Pendiente de validar por Alejandro

- Cargo: el borrador dice CEO; votumlabs.com y la prensa dicen CoCEO, junto a Borja Vera.
- Cifras: ronda de 1,2 M€ y más de 2.000 farmacias (El Referente, 13/11/2026).
- Los cuatro artículos son propuestas escritas por una IA en primera persona.
- Correo de contacto: ahora es el corporativo, `info@votumlabs.com`.
- Uso de los logos de Votum Labs, RUMM e Il Marchigiano.
- Datos del titular y revisión de los textos legales por una asesoría. Si el titular no es Votum Labs, usar un correo que no sea el de la empresa.
