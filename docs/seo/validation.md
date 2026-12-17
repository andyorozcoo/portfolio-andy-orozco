# Validación SEO técnica de PP-48

- **Validación local** · 3 de diciembre de 2026
- **Cambio evaluado** · PP-47, commit `03d3726`
- **URL de producción prevista** · `https://portfolio-andy-orozco.vercel.app/`

## Estado en V2.0

El sitemap incluye la raíz y las cuatro rutas `/proyectos/:slug` del catálogo. Robots referencia el sitemap por URL absoluta. Las reescrituras de Vercel sirven la SPA en los nueve alias y en las rutas de casos de estudio.

Con JavaScript, cada caso actualiza el título y la descripción según el proyecto y el idioma, y usa su propia URL canónica en el DOM. Ambos idiomas comparten URL. El HTML inicial que entrega Vercel es el mismo para todas estas rutas y contiene los metadatos de la raíz en español, incluido su canonical y la tarjeta social compartida. Un rastreador que solo lea la respuesta inicial puede mostrar la tarjeta general o agrupar las rutas bajo el canonical raíz. El sitemap permite descubrir las URLs. Las URL de proyecto inexistentes muestran un mensaje bilingüe al renderizar la SPA y la reescritura carece de un estado HTTP 404 específico para esos slugs.

Consulta la [validación de la versión](../qa/release-validation.md) para las comprobaciones locales actuales.

## Comprobaciones locales de PP-48 (históricas)

| ID | Prueba | Resultado | Evidencia |
| --- | --- | --- | --- |
| L01 | Compilación | PASS | `npm run build` terminó con código 0 y generó `dist/index.html` y los recursos públicos. |
| L02 | Formato del cambio | PASS | `git diff --check` y la comprobación del diff del commit PP-47 terminaron con código 0. |
| L03 | Metadatos únicos en el HTML inicial | PASS | `dist/index.html` contiene un título, una descripción y un canonical. Cada propiedad Open Graph y Twitter Card esperada aparece una vez en el `head`, con sus valores aprobados, sin depender de JavaScript. |
| L04 | Coherencia de URLs y texto | PASS | Canonical, `og:url` y la entrada del sitemap apuntan a la raíz HTTPS. Open Graph y Twitter comparten título, descripción, URL de imagen absoluta y texto alternativo. El tema es `#07111F`. |
| L05 | Imagen social | PASS | `dist/images/social/andy-orozco-social-v2.jpg` es un JPEG de **1200 × 630 px y 85 139 bytes**, idéntico al archivo en `public/` y menor que el objetivo de 250 kB. |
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

1. **P01.** Abre la raíz y un caso de estudio en producción. En **Red**, recarga con la caché deshabilitada y comprueba el estado del documento y `X-Robots-Tag`, si se envía. Revisa el canonical, Open Graph y Twitter Cards en el código fuente y compara con el canonical, título y descripción en el DOM, en ES y EN. Comprueba que la respuesta publicada no indique `noindex`.
2. **P02.** Abre `/robots.txt`, `/sitemap.xml` y `/images/social/andy-orozco-social-v2.jpg` en producción. Confirma HTTP 200 y los tipos `text/plain`, `application/xml` o `text/xml`, e `image/jpeg`. El sitemap debe enumerar la raíz y los cuatro casos, y la imagen debe cargar completa.
3. **P03.** Abre y recarga las nueve rutas heredadas, los cuatro casos y un slug inexistente. Verifica los destinos de la tabla siguiente y el mensaje bilingüe del caso inexistente. Desde `/#proyecto` navega a un caso, al siguiente y de regreso. Prueba Atrás y Adelante y comprueba la restauración del desplazamiento.
4. **P04.** Usa la URL raíz en el inspector de publicaciones de LinkedIn y en los destinos que quieras usar, por ejemplo un chat propio de WhatsApp. Compara la vista previa con el título, la descripción y la imagen del build. Si aparece una tarjeta anterior, actualiza la vista previa desde el inspector cuando esté disponible y repite la prueba. Registra plataforma, fecha y captura al actualizar el resultado.

| Ruta heredada | Destino esperado |
| --- | --- |
| `/inicio` | `/#inicio` |
| `/sobre-mi`, `/certificaciones` | `/#sobre-mi` |
| `/experiencia` | `/#experiencia` |
| `/proyectos`, `/proyecto` | `/#proyecto` |
| `/habilidades`, `/stack` | `/#habilidades` |
| `/contacto` | `/#contacto` |
