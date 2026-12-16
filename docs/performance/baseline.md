# Línea base de rendimiento — PP-7 / H1.1

**Fecha:** 30/11/2026. **Versión:** optimizaciones integradas en `main` y desplegadas en Vercel. **Fuente:** mediciones manuales proporcionadas para PP-30 y PP-31. La lentitud percibida dejó de presentarse según la validación manual.

## PP-30 — Lighthouse

| Métrica | Escritorio | Móvil |
| --- | ---: | ---: |
| Rendimiento | 100 | 98 |
| Accesibilidad | 98 | 98 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 0,2 s | 1,3 s |
| LCP | 0,2 s | 1,4 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 0,5 s | 4,1 s |

Se realizó **una medición por dispositivo** sobre la versión actualizada. Estos valores describen esas ejecuciones; no se calcularon medianas.

## PP-31 — DevTools Performance y Network

| Entorno | INP de sesión | CLS |
| --- | ---: | ---: |
| Local | 24 ms | 0 |
| Producción | 48 ms | 0 |

En las trazas se observaron fotogramas problemáticos y actividad de animaciones. **La causa exacta no está identificada.** Las trazas corresponden a sesiones individuales con viewport estrecho; los valores de INP son de sesión, no datos de campo.

En producción, con caché deshabilitada y sin limitación de red, Network registró **16 solicitudes**, **392 kB transferidos** y **742 kB de recursos**. `DOMContentLoaded` ocurrió a los **384 ms**, `Load` a los **521 ms** y la finalización de las solicitudes a los **6,51 s**. Las solicitudes visibles terminaron con respuestas **200/204**. El tiempo de finalización por sí solo no permite atribuir el retraso a un recurso concreto.

## Pendientes de verificación

Revisar la optimización residual de imágenes, las animaciones no compuestas, los recursos que bloquean el renderizado y la jerarquía de encabezados HTML. Son puntos señalados para análisis posterior; esta línea base no cuantifica su impacto ni confirma que expliquen los fotogramas problemáticos.

## Alcance de la evidencia

Los resultados proceden de las cifras y observaciones manuales proporcionadas para esta HU. No se adjuntaron informes Lighthouse ni trazas exportadas, no existen datos INP de campo y las muestras disponibles no permiten establecer variabilidad entre ejecuciones.
