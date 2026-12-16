# Validación de integración de V2.0

**Rama:** `feature/visual-atmosphere-refinement` · **Fecha:** 14 de diciembre de 2026.

**Dictamen:** apta técnicamente para integrarse en `dev`. Completar los pendientes de privacidad antes de exponer una vista previa o desplegar en producción. Las pruebas en navegador y la verificación de Vercel siguen pendientes.

## Resultados locales

| Área | Estado | Evidencia |
| --- | --- | --- |
| Build y dependencias | PASS | `npm run build` compiló 71 módulos con Vite 8.4.1. `npm audit` informó 0 vulnerabilidades. Los manifiestos de dependencias coinciden con `dev`. |
| Git | PASS | `git diff --check` y `git diff --check dev...HEAD` terminaron correctamente. `git status --short` confirmó el alcance de los cambios de validación. |
| Router | PASS | Vue Router en memoria resolvió los cuatro slugs, los nueve alias y sus anclas. Se comprobó Atrás/Adelante y, con DOM simulado, el foco al abrir un caso, la restauración de scroll y foco al volver y el desplazamiento instantáneo con movimiento reducido. El código confirma el regreso a `/#proyecto`, los enlaces anterior/siguiente, Proyectos activo en Navbar y el mensaje bilingüe para slugs inexistentes. |
| Internacionalización | PASS | 410 claves por idioma, mismos parámetros de interpolación y 356 referencias literales o de modelo resueltas. Se simuló el arranque con EN persistido y ambos idiomas en las cuatro rutas, verificando idioma, título, descripción y canonical sin cambiar la URL. Los textos incrustados en imágenes y videos corresponden al material original. |
| Recursos y carga modular | PASS | 70 rutas de recursos comprobadas y 95 archivos de `public/` presentes en `dist/` con el mismo contenido. El build separa la vista de caso, los dos visores, el reproductor y el carrusel universitario. Los seis MP4 de MatchGo pesan 36 976 442 bytes en total y sus portadas 264 220 bytes. Los MP4 tienen metadatos al inicio y solo una pista de video. Cada reproductor incorpora el MP4 después de una acción, con `preload="none"`; al reproducirlo se pausan los demás. |
| Galerías y carrusel | PASS | El código y los datos separan las dos portadas de MatchGo de sus 12 capturas de galería. Beto y Más conserva el reconocimiento ampliable sin galería de producto. Se simuló el bucle de 13 fotos universitarias, el rearme único a 3000 ms, el retorno del foco y la reanudación tras cerrar el visor, las pausas por interacción, visibilidad y movimiento reducido, y la limpieza al desmontar. La transición de 400 ms se verificó en CSS. |
| SEO | PASS | El HTML compilado contiene un título, una descripción, una URL canónica y un juego de etiquetas Open Graph y Twitter. La tarjeta social mide 1200 × 630 px y pesa 85 139 bytes. Robots referencia el sitemap con URL absoluta. El sitemap contiene la raíz y cuatro casos de estudio, sin anclas ni alias. |
| Seguridad y privacidad | PASS local / PENDING publicación | Se comprobaron las diez reescrituras y las tres cabeceras declaradas en Vercel. Se revisaron las dos capturas web recientes y las tres fotos grupales. Los WebP grupales carecen de bloques EXIF y XMP. Se contrastaron las autorizaciones documentadas de CR Homes Realty y de los videos de MatchGo. El HTML y los módulos compilados carecen del enlace al perfil personal de GitHub y conservan GitHub como competencia. |
| Código y accesibilidad | PASS local / PENDING navegador | No se encontraron imports evidentemente sin uso en los componentes Vue ni referencias al componente eliminado `ProjectDetailsDialog`. Se revisaron landmarks, skip link, foco visible, controles de teclado, diálogos nativos y sus manejadores de cierre y retorno del foco. La disposición, los gestos táctiles y el contraste requieren comprobación en navegador. |

Las validaciones de navegación e interacción usan historial en memoria, DOM simulado y temporizadores controlados. Las cifras de rendimiento de [PP-65](../performance/pp-65-validation.md) son históricas. Este bloque comprobó la carga por código y el artefacto compilado; no midió Lighthouse, LCP ni transferencias en un navegador.

## Hallazgos

| Gravedad | Hallazgo | Estado |
| --- | --- | --- |
| Crítico | Ninguno identificado en las comprobaciones ejecutadas. | — |
| Importante | Los casos de estudio compartían el título y la descripción de inicio. Sus URLs faltaban en el sitemap. | Corregido. El navegador actualiza el título, la descripción y el canonical por ruta, con el texto en el idioma activo. El XML incluye los cuatro casos. |
| Importante | El HTML inicial de la SPA conserva el canonical raíz y la tarjeta social general en todas las rutas. Los slugs inexistentes se resuelven con un mensaje en la aplicación. | Limitación documentada. Un servicio que usa solo el HTML inicial puede agrupar rutas bajo el canonical raíz o mostrar la tarjeta general. La reescritura tampoco define un 404 HTTP por slug inexistente. Véase la [validación SEO](../seo/validation.md). |
| Importante | Queda por confirmar que los datos de las capturas de MatchGo sean de demostración o publicables, y los permisos de las fotos grupales. La foto de Promoción Estudiantil muestra una placa y la de InfoContexto muestra un código en la pantalla del evento. | Pendiente antes de publicar. La autorización de las cuatro capturas de CR Homes Realty y la de los seis videos de MatchGo están documentadas. Véase la [revisión de privacidad](security-privacy-validation.md). |
| Menor | Vestigios del diálogo anterior en datos derivados y en una regla CSS de foco. | Corregido. El visor compartido conserva los estilos que utiliza. |
| Menor | Un componente, un catálogo y tres recursos de `src/` carecen de consumidores detectados. Trece fotos antiguas sin consumo directo se copian desde `public/` y suman 3 629 111 bytes. El HTML compartido también incluye la precarga del retrato de inicio en las rutas de proyecto. | Conservados para evitar una limpieza sin alcance definido. Medir en Red el coste de la precarga al abrir un caso directamente. |

## Comprobaciones manuales pendientes

| ID | Prueba | Qué verificar |
| --- | --- | --- |
| M1 | Responsive y teclado | En `npm run preview`, recorrer inicio y casos de estudio en ES/EN a 320, 375, 768, 1024, 1440 y 1920 px. Revisar el Navbar, títulos, diagramas, galerías y ausencia de desbordes. Usar Tab, Shift+Tab y Escape para comprobar foco visible, orden, cierre y retorno del foco. |
| M2 | Historial y accesos directos | Abrir y recargar los cuatro casos y un slug inexistente. Navegar por las tarjetas, anterior/siguiente y el regreso a proyectos. Probar Atrás/Adelante, anclas, ScrollSpy y persistencia del idioma tras recargar. |
| M3 | Visores y multimedia | Comprobar el grupo de dos portadas de MatchGo y su galería de 12, el reconocimiento ampliable de Beto y Más, y los visores universitario y académico. Probar teclado y tacto. En Red, confirmar que ningún MP4 se solicita antes de habilitar su reproductor y que al reproducir dos demostraciones se pausa la primera. |
| M4 | Movimiento y rendimiento | Recorrer el carrusel universitario, volver del visor y cambiar de pestaña. Comprobar la pausa, reanudación y movimiento reducido. Verificar el carrusel de Habilidades y el foco al navegar. Revisar Red y Consola, y medir Lighthouse si se necesita una línea base de esta versión. |
| M5 | Vercel y SEO | En una vista previa con acceso restringido o tras resolver los permisos, verificar las tres cabeceras HTTP en raíz, caso de estudio y recurso estático, además de la recarga de rutas directas y heredadas. Comprobar robots, sitemap, metadatos iniciales y renderizados y vista previa social. |
| M6 | Permisos y exposición | Confirmar el alcance de publicación de las capturas de MatchGo y las fotos grupales. Resolver los identificadores visibles que no sea necesario publicar. Si se va a exponer el repositorio, revisar por separado el alcance del historial documentado. |
