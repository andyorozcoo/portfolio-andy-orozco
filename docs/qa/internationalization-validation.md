# Validación de internacionalización de PP-20 / PP-55

## Implementación

- El selector ES/EN de escritorio y móvil usa un único estado reactivo. Español es el idioma inicial sin una preferencia válida. Si el navegador bloquea localStorage, la selección funciona durante la visita.
- Los catálogos centralizan el contenido profesional, la interfaz, la terminal, los textos alternativos, los nombres accesibles, los controles, los avisos de error y los contadores interpolados. Los datos mantienen los identificadores, imágenes, dimensiones y enlaces originales. El menú del CV ofrece ambos PDF y muestra primero el del idioma activo.
- El cambio de idioma actualiza el texto de las instancias existentes. Las listas conservan sus claves, los visores conservan referencias a sus evidencias y cada carrusel mantiene su índice o categoría. El Navbar invalida las medidas del indicador después de traducir. El menú móvil tiene desplazamiento propio si la altura disponible es insuficiente.
- El idioma inicial se aplica antes de montar Vue y sincroniza `html.lang`. En V2.0, el título y la descripción responden al idioma y a la ruta activa. El HTML inicial sigue en español y conserva el canonical de la raíz, los metadatos sociales y la precarga del retrato. Cada caso resuelve su canonical en el navegador; los dos idiomas comparten la URL y las anclas.

## Comprobaciones locales realizadas

- **PASS** · `npm run build` y `git diff --check`.
- **PASS** · Los catálogos tienen 250 claves por idioma, con paridad de claves y parámetros interpolados. Se comprobaron las referencias de plantillas y datos.
- **PASS** · La inspección de las plantillas encontró únicamente nombres propios, nombres técnicos y símbolos como texto literal visible. Los endónimos del selector y el CV conservan su etiqueta de idioma. Las imágenes decorativas mantienen `alt=""`. La marca temporal de español en el contenido principal ya se retiró.
- **PASS** · Una comprobación local con un documento simulado verificó el arranque con inglés persistido, el retorno a español, los metadatos dinámicos y los contadores y alternativas traducidos. Se verificó la presencia del canonical, la precarga y los metadatos iniciales en el HTML compilado.

La [validación de V2.0](release-validation.md) registra la paridad de los catálogos ampliados y las pruebas de metadatos de los cuatro casos de estudio.
- **Revisión de código** · Se comprobó que el selector no navega ni usa claves dependientes del idioma. Los diálogos y carruseles mantienen su lógica y estado. Se revisaron el ajuste de línea en tarjetas y botones, el ancho del Navbar y los controles de diálogos. La revisión de código no sustituye la inspección visual.

## Validación manual pendiente

| Caso | Comprobación en navegador |
| --- | --- |
| Selector y navegación | Cambiar el idioma mediante teclado en escritorio y móvil. Verificar el foco en el selector, la persistencia tras recargar, el indicador de sección y el hash e historial intactos. |
| Responsive | Revisar Navbar, tarjetas, botones, selector del CV y visores en ambos idiomas a 320, 375, 768 y 1024 px, además de un escritorio amplio y móvil horizontal. Confirmar que el selector es alcanzable en un menú móvil de poca altura. |
| Carruseles y diálogos | Cambiar de idioma tras avanzar la galería o seleccionar una categoría. Comprobar que el índice, la categoría y las pausas se conservan, con movimiento normal y reducido. Abrir un visor de cada tipo en ambos idiomas y verificar Escape, foco inicial y retorno. |
| Idioma y descarga | Confirmar pronunciación de controles y alternativas con lector de pantalla, ambos PDF accesibles y el correspondiente al idioma activo primero. |
