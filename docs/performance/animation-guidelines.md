# Validación de animaciones — PP-9

- **PP-34:** El fondo utiliza capas CSS estáticas. La terminal detiene su escritura fuera del viewport y muestra el contenido completo con `prefers-reduced-motion: reduce`. Las revelaciones y las reglas CSS existentes también contemplan esa preferencia. No se modificaron estos efectos.
- **PP-35:** La barra de progreso agrupa las actualizaciones por fotograma; el carrusel evita avanzar automáticamente fuera del viewport, con la pestaña oculta o con movimiento reducido. Las anclas del menú y las redirecciones del router ahora consultan la preferencia al desplazarse: usan movimiento inmediato cuando está activa y suave en los demás casos. Se conservan anclas, cierre del menú móvil y actualización del historial.
- **Criterio para el rediseño:** conservar animaciones que aporten orientación o respuesta a una interacción; priorizar `transform` y `opacity`, respetar movimiento reducido y comprobar en una traza el coste de cualquier efecto continuo o animación de propiedades que requieran layout o paint. Mantener un efecto existente salvo que una medición o un fallo reproducible justifique cambiarlo.

La línea base de PP-7 registró fotogramas problemáticos sin atribuirlos a un componente concreto. Queda pendiente validar manualmente el desplazamiento con ambas preferencias, el menú móvil y las rutas con ancla; también comparar trazas antes de atribuir coste a una animación.
# PP-64 · Bloque 1

Las entradas usan un único IntersectionObserver y animaciones CSS de transform y opacity. MotionReveal conserva la etiqueta semántica y recibe los retardos en milisegundos mediante delayMs. El contenido se renderiza visible. Cada elemento se observa hasta su primera entrada o hasta el desmontaje. El foco cancela la entrada y la consulta de movimiento reducido se aplica también durante la animación.

En escritorio, la entrada dura 590 ms. En pantallas de hasta 767 px dura 500 ms, con la mitad del recorrido y el 55 % del retardo. El Hero escalona nombre, rol, descripción, disponibilidad y acciones. El retrato queda fuera de la secuencia y se elimina el fundido de la vista completa. Experiencia anima sus encabezados, cinco contribuciones y Stack sobre hitos fijos. Los párrafos universitarios y el marco del carrusel se revelan por separado.

**Comprobaciones locales.** Compilación de producción y revisión del diff. Una simulación del observador comprobó la activación en viewport, el foco, la preferencia de movimiento, el respaldo sin observador y la desconexión. Se revisaron las dimensiones y la prioridad de carga del retrato.

**Revisión manual pendiente.** A 320, 768 y 1440 px, comprobar la secuencia al cargar y al entrar por ancla, el menú de CV con teclado durante la entrada, el ScrollSpy y el carrusel universitario. Alternar la preferencia de movimiento durante la escritura y durante una entrada. Comparar LCP, CLS y una traza de scroll con PP-63 bajo las mismas condiciones.

## PP-64 · Bloque 3

Proyectos y Contacto reutilizan la entrada única de MotionReveal con 90 ms de escalonado por tarjeta. En Proyectos la entrada usa `transform`, la elevación usa `translate` y el zoom de 1,035 se aplica a la imagen. En Contacto, hover y foco elevan la superficie y el icono. El texto y el área del enlace mantienen su posición.

En Formación, cada tarjeta entra desde su lado del eje con un recorrido de 28 px en escritorio y 14 px en móvil. El eje base permanece visible. Su iluminación llega hasta el 58 % de la altura de la ventana, medido desde arriba. Cada nodo se activa cuando su centro cruza esa línea y se desactiva al retroceder. El progreso inicial se calcula desde la posición efectiva de scroll, incluida una llegada por ancla o una restauración del historial.

Mientras el eje está visible, los eventos de scroll comparten un único fotograma pendiente. Las medidas del eje y los nodos se reutilizan hasta un cambio de tamaño, una nueva entrada o la restauración de la página. Al activar movimiento reducido se detiene el seguimiento y queda visible la cronología estática.

**Validación local.** La simulación con geometría y observadores controlados verificó entradas de una sola ejecución, avance y retroceso entre los tres nodos, acceso a las tres anclas, restauración de posición, invalidación de medidas, cambio de preferencia y limpieza al desmontar. La revisión visual a 320, 768 y 1440 px y la medición de fluidez en DevTools quedan pendientes.
