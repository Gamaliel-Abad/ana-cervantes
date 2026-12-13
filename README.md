# Ana Cervantes — Web Elemental

Landing de una página para la práctica veterinaria de la Dra. Ana Cervantes.
Es la plantilla base de **Web Elemental**: 3 secciones, hasta 3 imágenes de contenido
+ logo, WhatsApp y SEO básico. Sin formulario, analytics, mapa, catálogo, pagos,
correo, blog ni panel.

## Estructura de la página

- **#portada:** hero con recorte de la doctora sobre azul, ideas flotantes y CTA.
- **#servicios:** servicios en filas y una nota de una línea sobre productos.
- **#contacto:** foto de la consulta, bio breve, WhatsApp y datos de confianza
  (formación, atención y modalidad). No hay dirección ni horario publicados.

El header y el footer no cuentan como secciones.

## Versión de 4 secciones

La versión anterior con `#quien-es` y el panel de productos se conserva en:

```text
variants/index-4-secciones.astro
```

Está fuera de `src/pages`, así que no genera ruta. Para restaurarla, copiarla a
`src/pages/index.astro` y cambiar los imports `../src/` por `../`. No se debe borrar:
es la base para Web Esencial/Plus.

## Configuración

Todo lo que cambia por cliente vive en `src/config.ts`:

- `name`, `tagline`, `role`, `since`
- `domain` (demo `.com.mx`; TODO cliente)
- `whatsapp.number` y `whatsapp.message`
- `phone` (vacío por ahora; el canal es WhatsApp)
- `contact.address`, `contact.hours` (vacíos y no visibles en Web Elemental)
- `aboutFacts`
- `servicesTitle`, `servicesIntro`, `services`
- `productsNote`
- `images.hero`, `images.service`
- `logo.navy`, `logo.light`
- `seo.title`, `seo.description`, `seo.ogImage`

### Placeholders y TODO

- **WhatsApp:** `number: '520000000000'` es un placeholder de ceros, no un número
  real. TODO cliente: reemplazarlo por `52` + 10 dígitos antes de publicar.
- **Dominio:** `https://anacervantes.com.mx` es un dominio demo .com.mx para que
  canonical, Open Graph, sitemap y robots sean coherentes. TODO cliente: cambiarlo
  por el dominio real.
- **Dirección y horario:** no se muestran en Web Elemental. Las claves existen vacías
  para no publicar placeholders; se completan en productos superiores.
- **Imágenes:** la página usa 2 imágenes de contenido (recorte del hero y foto de la
  consulta) + logo. Son demo. El cliente debe entregar las suyas.
- **Retrato:** `retrato-ana-cervantes.jpg` se conserva para la versión de 4 secciones;
  no se usa en la página de 3 secciones.

## Optimización de imágenes

- Hero y foto de contacto se sirven con `<Picture>` en **AVIF**, con **WebP** como
  fallback y `srcset` responsive.
- Anchos generados: hero 420–820 px; contacto 480–960 px. El navegador elige según
  el viewport y la densidad de pantalla.
- El hero carga con `loading="eager"` y `fetchpriority="high"`; la foto de contacto
  usa `loading="lazy"`.
- Logos en WebP; favicons en PNG; OG en JPEG.
- Los archivos fuente no se editaron: la optimización se genera en el build.
- Tamaños aproximados de los AVIF servidos: hero 17–38 KB, contacto 15–36 KB.

## SEO

- `title`, `meta description`, canonical, Open Graph, Twitter card y `alt` text.
- `/sitemap.xml` y `/robots.txt` se generan desde `src/pages/` y usan el dominio de
  `siteConfig` / `astro.config.mjs`.
- `og-b.jpg` es la imagen Open Graph 1200 × 630.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

Build verificado con Astro 7.

## Alcance de Web Elemental

Una página, 3 secciones, hasta 3 imágenes + logo, WhatsApp, SEO básico, dominio
.com.mx, hosting año 1, SSL, factura y 30 días de garantía. Sin formulario, Google
Business, analytics, mapa, catálogo, pagos, correo, blog, panel, mantenimiento,
revisiones, juntas ni diseño custom.
