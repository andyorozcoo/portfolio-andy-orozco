# Carga modular y navegación — PP-10 / H1.4

## Estado en V2.0

Vue Router usa una sola vista diferida para `/proyectos/:slug`. La página principal conserva anclas estables y módulos asíncronos de Experiencia, Habilidades y Contacto solicitados al montar sus padres. La vista de proyecto monta el visor solo al abrir una imagen. El módulo del reproductor se solicita al montar las demostraciones de MatchGo y cada MP4 se incorpora tras una acción del visitante.

La aplicación usa Vue Router para actualizar el historial y respeta `savedPosition` al volver o avanzar. Las reescrituras de Vercel incluyen los nueve alias heredados y la ruta dinámica de proyectos. Consulta la [validación de la versión](../qa/release-validation.md) para las pruebas actuales.

## Registro histórico de PP-10

### PP-36 — Componentes y chunks

`HomeView.vue` declara con `defineAsyncComponent` las secciones `ExperienceSection`, `SkillsSection` y `ContactSection`; `ExperienceCard.vue` declara de igual forma `ImageCarousel`. `npm run build` completó correctamente y generó estos archivos JavaScript separados:

| Chunk | Tamaño sin comprimir |
| --- | ---: |
| `ExperienceSection-Wg96oMGS.js` | 8,66 kB |
| `SkillsSection-DdH8tCPZ.js` | 54,69 kB |
| `ContactSection-BzGi7a5F.js` | 1,74 kB |
| `ImageCarousel-Crh9NyOI.js` | 10,50 kB |

La vista monta las tres secciones al renderizar la página y la tarjeta de experiencia monta el carrusel. Por ello, los imports dinámicos separan el código en chunks, pero **no implementan carga diferida por viewport**. No se identificó un fallo de compilación ni una dependencia faltante que requiera corrección. El orden y tiempo de descarga efectivos quedan pendientes de una traza de Network.

### PP-37 — Navegación

`router/index.js` define `/` y redirecciones de rutas heredadas a anclas de la página única. `Navbar.vue` desplaza a la sección, cierra el menú móvil y actualiza el fragmento de la URL con `history.replaceState`. El desplazamiento consulta `prefers-reduced-motion`: es inmediato con movimiento reducido y suave en los demás casos.

Limitaciones comprobables en el código:

- `replaceState` sustituye la entrada actual; los clics del menú no crean pasos entre secciones para Atrás/Adelante y no son navegaciones de Vue Router.
- `scrollBehavior` no utiliza `savedPosition`: al volver a una ruta sin ancla devuelve la posición superior, sin restaurar la posición anterior.

Queda pendiente validar manualmente en el despliegue: clics en anclas y menú móvil, Atrás/Adelante, apertura directa y recarga de `/` con fragmento, y acceso directo y recarga de cada ruta heredada. También conviene comprobar que las anclas de secciones asíncronas se alcanzan durante la carga inicial. El repositorio no contiene configuración de Vercel que permita confirmar aquí el fallback de las rutas directas.

La política de historial, la restauración de posición y cualquier cambio estructural de navegación se derivan a **PP-16**. PP-10 no requiere cambios de código funcional con la evidencia disponible.
