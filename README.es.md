# Andy Orozco Castro · Portafolio profesional

[English](README.md) | [Español](README.es.md)

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Idiomas](https://img.shields.io/badge/Languages-ES%20%2F%20EN-24527a)

Portafolio bilingüe enfocado en desarrollo backend y full stack. Reúne experiencia profesional, casos de estudio de proyectos, competencias técnicas y credenciales académicas en una aplicación de una sola página.

[Ver el portafolio](https://portfolio-andy-orozco.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/andy-orozco) · [GitHub](https://github.com/andyorozcoo)

## Funcionalidades

- Experiencia profesional, cuatro casos de estudio de proyectos y un explorador de competencias organizado en siete categorías.
- Detalles de proyectos, visores de imágenes, una línea de tiempo académica y CV descargables en español e inglés.
- Navegación por secciones mediante enlaces directos, historial del navegador e indicador de la sección activa.
- Selector ES/EN en escritorio y móvil, con controles por teclado y compatibilidad con movimiento reducido.

## Tecnologías y arquitectura

El sitio usa componentes de archivo único de **Vue 3** con la API de Composición, **Vue Router**, **Vite**, **Tailwind CSS** y **Simple Icons**. Vercel sirve el build estático. El portafolio no tiene servidor de aplicaciones ni base de datos.

| Ruta | Responsabilidad |
| --- | --- |
| `src/views/HomeView.vue` | Reúne las secciones de la página y define sus anclas |
| `src/components/` | Estructura de la página, secciones, diálogos y controles interactivos |
| `src/data/` | Registros de experiencia, proyectos y competencias con identificadores estables y referencias a recursos |
| `src/i18n/` | Estado reactivo del idioma y catálogos de traducción en español e inglés |
| `src/router/` | Redirecciones de rutas heredadas, navegación por anclas y restauración del desplazamiento |
| `public/` | Imágenes públicas, CV y recursos de SEO |
| `docs/` | Decisiones técnicas, evidencias de QA y comprobaciones pendientes |

El módulo propio de internacionalización usa español por defecto, recupera el idioma seleccionado del almacenamiento local cuando está disponible y recurre al español si falta alguna traducción. Actualiza el idioma, el título y la descripción del documento en el navegador. Ambas versiones comparten la misma URL y los mismos identificadores de sección. El HTML inicial incluye los metadatos en español, la URL canónica y las etiquetas de vista previa para redes sociales.

## Rendimiento, accesibilidad y seguridad

- **Carga.** El HTML precarga el retrato responsive en WebP con las mismas variantes y tamaños del Hero. Las dimensiones de las imágenes reservan espacio en la página, y las imágenes secundarias se cargan de forma diferida cuando corresponde. Experiencia, Habilidades y Contacto tienen archivos JavaScript separados que se solicitan al montar sus componentes padre. Los diálogos de proyectos y evidencias académicas se cargan bajo demanda.
- **Animaciones.** Las entradas usan un observador de intersección compartido y animan la transformación y la opacidad con CSS. Los carruseles se pausan al salir de la vista o cuando el documento está oculto. La pista de Habilidades agrupa las mediciones geométricas y conserva la animación en curso si la geometría permanece igual.
- **Accesibilidad.** La página utiliza secciones semánticas, un enlace para saltar al contenido, foco visible y controles de teclado. Los diálogos modales usan el elemento nativo `dialog`, se cierran con Escape y restauran el foco. Los textos alternativos y las etiquetas de los controles siguen el idioma seleccionado. Las animaciones respetan `prefers-reduced-motion`.
- **Seguridad y privacidad.** La configuración de Vercel declara `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` y `X-Frame-Options: DENY`. La comprobación efectiva de las cabeceras queda para el despliegue. Considera que cualquier archivo en `public/` se puede descargar directamente y resuelve los permisos de publicación pendientes en las notas de seguridad antes de publicar.

## Ejecución local

Usa Node.js **20.19 o superior dentro de la serie 20.x, o 22.12 o superior**, según la versión de Vite fijada en el proyecto, y npm.

```sh
npm ci
npm run dev
```

Abre la URL local que muestra Vite. Para compilar y servir localmente el build de producción:

```sh
npm run build
npm run preview
```

## Actualización de contenido

1. Edita los registros de experiencia, proyectos o competencias en `src/data/`. Los datos de la línea de tiempo académica están en `src/views/HomeView.vue`.
2. Añade o actualiza las entradas correspondientes en `src/i18n/locales/es.js` y `src/i18n/locales/en.js`, incluidas las leyendas y las etiquetas accesibles. Mantén la coherencia de las claves de traducción, los identificadores de sección y los parámetros de interpolación.
3. Mantén las imágenes públicas optimizadas y verifica sus dimensiones. Si cambian las variantes del retrato del Hero, actualiza `srcset` y `sizes` junto con la precarga en `index.html`.
4. Compila el sitio, revisa ambos idiomas en la vista previa y ejecuta `git diff --check`.

## Despliegue y flujo Git

Importa el repositorio en Vercel como proyecto de Vite. Usa `npm run build` como comando de compilación y `dist` como directorio de salida. [vercel.json](vercel.json) define las cabeceras de seguridad y las reescrituras específicas para las rutas heredadas.

Abre un pull request de `feature/PP-*` a `dev`. Incluye el resultado de la compilación y las comprobaciones pertinentes en la vista previa. Confirma los permisos requeridos para los recursos y luego integra `dev` en `main` para el despliegue en Vercel.

## Notas técnicas

- **Rendimiento.** [Línea base histórica](docs/performance/baseline.md), [validación y optimización](docs/performance/pp-65-validation.md), [guía de imágenes](docs/performance/image-guidelines.md), [guía de animaciones](docs/performance/animation-guidelines.md) y [carga modular](docs/performance/modular-loading.md).
- **Calidad.** [Internacionalización](docs/qa/internationalization-validation.md), [accesibilidad](docs/qa/accessibility-validation.md), [enlaces y recursos](docs/qa/links-resources-validation.md), [seguridad y privacidad](docs/qa/security-privacy-validation.md) y [SEO](docs/seo/validation.md).

## Autor

**Andy Orozco Castro** es desarrollador Backend & Full Stack en Costa Rica. Su trabajo abarca aplicaciones web, APIs REST, bases de datos y arquitectura de software. Conecta con él en [LinkedIn](https://www.linkedin.com/in/andy-orozco) o explora su trabajo en [GitHub](https://github.com/andyorozcoo).
