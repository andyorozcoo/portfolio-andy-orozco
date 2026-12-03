# Validación SEO técnica de PP-48

- **Validación local** · 3 de diciembre de 2026
- **Cambio evaluado** · PP-47, commit `03d3726`
- **URL de producción prevista** · `https://portfolio-andy-orozco.vercel.app/`

## Comprobaciones locales completadas

| ID | Prueba | Resultado | Evidencia |
| --- | --- | --- | --- |
| L01 | Compilación | PASS | `npm run build` terminó con código 0 y generó `dist/index.html` y los recursos públicos. |
| L02 | Formato del cambio | PASS | `git diff --check` y la comprobación del diff del commit PP-47 terminaron con código 0. |
| L03 | Metadatos únicos en el HTML inicial | PASS | `dist/index.html` contiene un título, una descripción y un canonical. Cada propiedad Open Graph y Twitter Card esperada aparece una vez en el `head`, con sus valores aprobados, sin depender de JavaScript. |
| L04 | Coherencia de URLs y texto | PASS | Canonical, `og:url` y la entrada del sitemap apuntan a la raíz HTTPS. Open Graph y Twitter comparten título, descripción, URL de imagen absoluta y texto alternativo. El tema es `#07111F`. |
| L05 | Imagen social | PASS | `dist/images/social/andy-orozco-1200x630.jpg` es un JPEG de **1200 × 630 px y 85 139 bytes**, idéntico al archivo en `public/` y menor que el objetivo de 250 kB. |
| L06 | Robots y sitemap | PASS | Los dos archivos están incluidos sin cambios en `dist`. `robots.txt` permite la raíz y referencia el sitemap por URL absoluta. El XML contiene una única URL, sin anclas, rutas heredadas ni URLs artificiales. |
| L07 | Compatibilidad local con Vercel | PASS | Las nueve reescrituras de `vercel.json` son puntuales y corresponden a las rutas heredadas. Ninguna coincide con `/robots.txt`, `/sitemap.xml`, la imagen social o el favicon. |
| L08 | Regresión de rutas en memoria | PASS | Vue Router resolvió la raíz, las nueve redirecciones y las seis anclas existentes. Se comprobó Atrás y Adelante entre `#experiencia` y `#proyecto` con historial en memoria. |
| L09 | Vigencia y datos sensibles | PASS | El texto coincide con el perfil aprobado. La revisión visual de la tarjeta, incluida una miniatura de 360 × 189 px, muestra el retrato y el contenido profesional previsto sin documentos de identificación ni datos de contacto. El JPEG contiene únicamente el segmento auxiliar JFIF, sin EXIF, XMP ni IPTC detectados. |
| L10 | Alcance y dependencias | PASS | PP-47 cambia solo `index.html`, la imagen social, `robots.txt` y `sitemap.xml`. El router, las vistas, la configuración de Vercel y los manifiestos de dependencias coinciden con el estado anterior a PP-47. |

## Validaciones externas pendientes de producción

| ID | Prueba | Resultado | Resultado esperado |
| --- | --- | --- | --- |
| P01 | Respuesta HTML pública | PENDING | La raíz devuelve HTTP 200 y su código fuente presenta las mismas etiquetas y URLs que el build local. |
| P02 | Archivos públicos y tipos de contenido | PENDING | Robots, sitemap e imagen devuelven HTTP 200 y sus tipos son texto, XML y JPEG respectivamente. |
| P03 | Navegación en Vercel | PENDING | Los accesos directos, la recarga y Atrás/Adelante mantienen el comportamiento de la SPA y sus destinos de sección. |
| P04 | Vista previa al compartir | PENDING | Los servicios de destino recuperan la tarjeta actual y muestran el título, la descripción y la imagen esperados. |

### Pasos manuales

1. **P01.** Tras desplegar PP-47, abre la raíz de producción. En las herramientas de desarrollo, pestaña **Red**, recarga con la caché deshabilitada y revisa el estado del documento y el encabezado `X-Robots-Tag`, si se envía. En **Ver código fuente de la página**, confirma que la respuesta contiene el canonical, Open Graph y Twitter Cards. Comprueba que la respuesta de producción no indique `noindex`.
2. **P02.** Abre `/robots.txt`, `/sitemap.xml` y `/images/social/andy-orozco-1200x630.jpg` bajo el dominio de producción. En **Red**, confirma HTTP 200 y los tipos `text/plain`, `application/xml` o `text/xml`, e `image/jpeg`, en ese orden. Confirma que el sitemap enumera solo la raíz y que la imagen carga completa.
3. **P03.** Abre y recarga directamente las nueve rutas heredadas. Verifica sus destinos en la tabla siguiente. Luego navega desde el menú entre Experiencia y Proyectos y prueba Atrás y Adelante. Comprueba también una recarga directa de `/#proyecto`.
4. **P04.** Usa la URL raíz en el inspector de publicaciones de LinkedIn y en los destinos que quieras usar, por ejemplo un chat propio de WhatsApp. Compara la vista previa con el título, la descripción y la imagen del build. Si aparece una tarjeta anterior, actualiza la vista previa desde el inspector cuando esté disponible y repite la prueba. Registra plataforma, fecha y captura al actualizar el resultado.

| Ruta heredada | Destino esperado |
| --- | --- |
| `/inicio` | `/#inicio` |
| `/sobre-mi`, `/certificaciones` | `/#sobre-mi` |
| `/experiencia` | `/#experiencia` |
| `/proyectos`, `/proyecto` | `/#proyecto` |
| `/habilidades`, `/stack` | `/#habilidades` |
| `/contacto` | `/#contacto` |
