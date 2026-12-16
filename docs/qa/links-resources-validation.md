# Validación de enlaces, recursos y contacto — PP-49

Validación local realizada el 3 de diciembre de 2026 sobre la rama `feature/PP-21-links-resources-validation`.

## Comprobaciones locales

| ID | Prueba | Resultado | Evidencia |
| --- | --- | --- | --- |
| L01 | Referencias de las capturas antiguas | PASS | Antes de retirarlas se comprobó que la SPA no usaba `beto-login.png`, `beto-preview.jpg` ni `beto-preview.png`. El código fuente y los assets compilados siguen sin referenciarlas. |
| L02 | Recursos públicos retirados | PASS | Las tres capturas están ausentes de `public/images/projects/` y `dist/images/projects/`. Los otros 15 recursos sin consumo activo se conservan. |
| L03 | Idioma interno del CV español | PASS | Las dos entradas `/Lang` pasaron de `en-US` a `es-CR`. La comparación con el PDF de Git confirmó que solo cambiaron esos dos valores. El documento conserva su longitud, tablas de referencias, página y cuatro anotaciones de enlace. |
| L04 | CV inglés y archivos de descarga | PASS | El CV inglés coincide byte a byte con el original. Ambos PDF de `dist/files/` coinciden con sus respectivas copias de `public/files/`, y las dos rutas del selector resuelven a archivos existentes. |
| L05 | Inventario de recursos activos | PASS | Los 55 recursos referenciados existen en `public/` y se copiaron a `dist/`. Incluyen los dos CV, retratos, portadas y evidencias de proyectos, fotos universitarias, certificados académicos, logos y recursos SEO. |
| L06 | Rutas y navegación existentes | PASS | Se verificaron las seis anclas del Hero y el Navbar, los nueve alias con Vue Router en memoria y su correspondencia con las reescrituras de Vercel. |
| L07 | Contacto y enlaces externos | PASS | Se verificaron localmente los protocolos de contacto, los atributos de seguridad de los enlaces que abren otra pestaña y el sitio público de Beto y Más como único enlace de proyecto. |
| L08 | Compilación | PASS | `npm run build` terminó con código 0. |
| L09 | Formato y alcance del cambio | PASS | `git diff --check` pasó. El cambio se limita a las tres capturas retiradas, el metadato del CV español y este informe. |

## Comprobaciones manuales pendientes

| ID | Prueba | Resultado | Pasos y resultado esperado |
| --- | --- | --- | --- |
| P01 | Descargas y accesibilidad de los CV | PENDING | En escritorio y móvil, descarga ambos PDF desde el Hero. Comprueba el idioma, el nombre de descarga, la legibilidad y los hipervínculos. Con un lector de pantalla, comprueba que el CV español se lea con la variante de español disponible. |
| P02 | Navegación, galerías y visores | PENDING | Prueba los CTA, las anclas, las rutas heredadas y la recarga directa de los cuatro casos de estudio. Abre las galerías y los certificados. Comprueba Escape, retorno del foco, acceso a tamaño original y controles táctiles. Revisa Red y Consola durante el recorrido. |
| P03 | Destinos externos y canales de contacto | PENDING | Abre LinkedIn y Beto y Más. Comprueba que correo y WhatsApp abran el destino previsto sin enviar mensajes de prueba. Confirma que la interfaz web no enlace al perfil personal de GitHub. |
| P04 | Ausencia de las capturas en producción | PENDING | Tras desplegar, solicita las tres rutas antiguas bajo `/images/projects/` con la caché deshabilitada. Deben devolver HTTP 404. Verifica también que las portadas y la evidencia de Beto y Más sigan cargando. |
