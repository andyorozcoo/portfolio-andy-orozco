# PP-65 · Validación y optimizaciones finales

Fecha de registro 04/12/2026. Rama feature/PP-61-visual-motion-experience.

## Evidencias y alcance

El propietario informó que completó las 41 comprobaciones y seis ejecuciones Lighthouse del protocolo sobre Vite Preview local. Las comprobaciones funcionales, responsive y de accesibilidad resultaron satisfactorias. La matriz siguiente registra ese reporte. Las pruebas de navegador no fueron ejecutadas por el agente y sus resultados corresponden al estado anterior a estas optimizaciones.

| ID | Comprobación | Resultado informado |
| --- | --- | --- |
| L01 | Compilación de producción | PASS |
| L02 | Revisión del diff | PASS |
| L03 | Respuesta de Vite Preview | PASS |
| L04 | Descarga HTTP e integridad de ambos CV | PASS |
| F01 | ScrollSpy y Contacto al final de página | PASS |
| F02 | Anclas y CTA | PASS |
| F03 | Historial y restauración | PASS |
| F04 | Acceso directo y recarga con hash | PASS |
| F05 | Rutas heredadas | PASS |
| F06 | Menú móvil | PASS |
| F07 | Hero y terminal | PASS |
| F08 | Selector y descargas de CV | PASS |
| F09 | Carrusel universitario de doce imágenes | PASS |
| F10 | Pausas universitarias | PASS |
| F11 | Visor universitario | PASS |
| F12 | Cuatro detalles de proyectos | PASS |
| F13 | Galerías de proyectos | PASS |
| F14 | Carrusel unificado de siete categorías | PASS |
| F15 | Navegación de categorías | PASS |
| F16 | Pausa mediante clic, Enter y Espacio | PASS |
| F17 | Pausas temporales de Habilidades | PASS |
| F18 | Línea académica bidireccional | PASS |
| F19 | Certificados y evidencias | PASS |
| F20 | Contacto y microinteracciones | PASS |
| A01 | Teclado y foco | PASS |
| A02 | Lector de pantalla | PASS |
| A03 | Movimiento reducido | Funcionalidad satisfactoria; transiciones CSS residuales observadas |
| A04 | Suspensión al ocultar el documento | PASS |
| R01 | Responsive a 320 px | PASS |
| R02 | Responsive a 375 px | PASS |
| R03 | Responsive a 768 px | PASS |
| R04 | Responsive a 1024 px | PASS |
| R05 | Responsive a 1440 px | PASS |
| R06 | Responsive a 1920 px | PASS |
| P01 | Carga inicial y tareas largas | Ejecutada; oportunidades registradas abajo |
| P02 | Recorrido descendente y ascendente | Ejecutada; ninguna tarea superior a 50 ms durante el recorrido |
| P03 | Carruseles activos y pausados | Ejecutada; bajo consumo del hilo principal y suspensión correcta |
| P04 | Recorrido con movimiento reducido | Ejecutada; ninguna tarea superior a 50 ms y transiciones residuales |
| P05 | Paint y composición | Ejecutada; coste concreto de máscaras/composición pendiente de atribución |
| P06 | Network inicial | Ejecutada; 14 solicitudes sin fallos |
| P07 | Carga bajo demanda y caché | PASS |

## Lighthouse anterior a las optimizaciones

Medianas de tres ejecuciones por dispositivo, seis informes en total, proporcionadas por el propietario.

| Métrica | Desktop local | Mobile local |
| --- | ---: | ---: |
| Performance | 100 | 91 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP | No proporcionado | 2957 ms |
| TBT | No proporcionado | 192,5 ms |
| CLS | 0 | 0 |

FCP y Speed Index actuales no fueron proporcionados. La referencia histórica de PP-7 en Vercel fue Performance 100 Desktop y 98 Mobile, con una sola ejecución por dispositivo. Las nuevas mediciones locales y las históricas tienen entornos y metodología diferentes.

Antes de los cambios, Mobile Performance y LCP incumplían los objetivos de 95 y 2500 ms. TBT cumplía el límite de 200 ms, con escaso margen. Desktop y CLS cumplían sus objetivos. El resultado posterior a los cambios está pendiente de medición.

## Performance y Network informados

- Tareas iniciales de 124,88 ms y 52,12 ms asociadas al módulo principal y SkillsSection.
- Recálculos de layout de 36,22 ms y 24,06 ms durante la inicialización.
- Retrato del Hero identificado como LCP, descubierto después de ejecutar JavaScript.
- SkillsSection y sus dependencias solicitados durante la carga inicial.
- Ahorro potencial estimado por Lighthouse Mobile de aproximadamente 372 KiB en imágenes. No equivale a una reducción obtenida con estos cambios.
- 362 eventos DroppedFrame en una traza de Habilidades de 15,51 s. Su correspondencia con fotogramas visibles perdidos sigue sin determinarse.
- Carruseles con bajo consumo del hilo principal y suspensión correcta al pausarlos.
- Layout durante la escritura de la terminal y transiciones residuales con movimiento reducido.
- Network inicial con 14 solicitudes, 266 kB transferidos, 422 kB de recursos y ninguna solicitud fallida.
- Carga diferida de diálogos e imágenes ampliadas y reutilización de caché correctas.

## Optimizaciones implementadas

- Precarga responsive en el HTML inicial. Preload y Hero comparten exactamente candidatos y tamaños, con prioridad alta. Se conserva la estrategia de descubrimiento anticipado y se actualizan conjuntamente a WebP.
- Variantes WebP del retrato codificadas localmente mediante PHP/GD existente, calidad 90. Se preservan los JPEG, los colores, el encuadre CSS y las dimensiones de las variantes de 480 y 816 px. Se añade una variante intermedia para evitar elegir 816 px cuando 640 px son suficientes.
- Se probaron en memoria la primera fotografía universitaria y la portada de Beto y Más a calidad alta. WebP produjo archivos mayores, por lo que se conservaron sus recursos actuales. La optimización de imágenes de esta intervención se concentra en el retrato prioritario.
- Las notificaciones ResizeObserver del carrusel se agrupan en un fotograma. El observador inicia la primera medición, evitando duplicarla con onMounted. Se leen distancia y límites antes de modificar la animación. Si la geometría y el modo no cambian, se conserva la animación y su posición, incluso durante navegación manual. Al cambiar el tamaño se conserva la fase proporcional. El fotograma pendiente se cancela al desmontar.
- Se aplica contain: layout al contenedor interno de texto de la terminal. La reserva de altura y los intervalos existentes se conservan. El alcance de los recálculos y su beneficio temporal necesitan una traza posterior.
- Movimiento reducido utiliza animation: none y transition: none, sustituyendo las duraciones residuales de 1 ms. Las pausas reactivas de los carruseles siguen gestionándose en JavaScript.

| Recurso del Hero | JPEG anterior | WebP nuevo | Diferencia de archivo |
| --- | ---: | ---: | ---: |
| 480 × 640 | 50 794 B | 43 704 B | −7090 B |
| 640 × 853 | Sin variante previa | 61 468 B | Variante adicional |
| 816 × 1088 | 110 343 B | 88 144 B | −22 199 B |

El navegador selecciona un candidato según viewport y DPR. Las diferencias de archivo no deben sumarse como ahorro de una carga. Se inspeccionaron las versiones de 816 px y se verificó la decodificación y dimensiones de las tres variantes. Las comparaciones de píxeles frente al JPEG o su reducción registraron PSNR de 41,73, 40,71 y 43 dB respectivamente. La revisión final del retrato dentro del Hero queda pendiente.

## Validación posterior a los cambios

Las simulaciones locales utilizan APIs y geometría controladas. No constituyen pruebas realizadas en un navegador.

Las comprobaciones locales enumeradas a continuación finalizaron con resultado PASS.

- Compilación de producción y git diff --check.
- Simulación del carrusel con agrupación de notificaciones, geometría idéntica sin reconstrucción, conservación de una transición manual, resize con fase conservada, siete categorías, 50 px/s, vuelta a Backend, pausa manual/temporal, teclado, movimiento reducido y limpieza.
- Verificación de correspondencia entre preload y Hero, candidatos existentes en dist y conservación de los recursos originales.
- Verificación de la terminal y de las reglas de movimiento reducido.

Al cierre de PP-65 quedaban pendientes nuevas ejecuciones Lighthouse y las comprobaciones afectadas de responsive, retrato, resize, carrusel, teclado, movimiento reducido y navegación. En Network queda por verificar una única resolución del retrato por recarga, sin cambiar viewport ni DPR durante la captura.

## Mejoras pospuestas y dictamen

Se posponen la carga de secciones por proximidad, la coordinación adicional con el router, cambios complejos de composición gráfica y la investigación profunda de máscaras/DroppedFrame. El montaje inicial de SkillsSection y la descarga del chunk compartido de iconos continúan siendo oportunidades conocidas.

El dictamen técnico de PP-65 fue aprobado con validación visual posterior pendiente.

## Medición de seguimiento en PP-52

El 15 de diciembre de 2026, el propietario reportó Performance **100 en Desktop y 97 en Mobile** sobre la raíz de `dev` en Vite Preview. Ambos perfiles cumplieron los objetivos de PP-29 en esas ejecuciones. El acta de PP-52 conserva la configuración, la tabla completa y las observaciones separadas de 89 y 59 puntos obtenidas en `/#proyecto` bajo otras condiciones. Las cifras de esta sección corresponden al build de V2.0 medido localmente. [Validación de release de PP-52](../qa/release-validation.md#lighthouse-local)
