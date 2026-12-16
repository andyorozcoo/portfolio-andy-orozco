# Criterios de imágenes para nuevos proyectos — PP-8

- Confirmar que cada ruta apunta a un archivo existente y usar la versión optimizada en la interfaz. Conservar originales solo cuando tengan un uso identificado.
- Preparar imágenes para el ancho real de la tarjeta o vista ampliada y la densidad de pantalla prevista. Elegir un formato comprimido adecuado al contenido; revisar peso y calidad visual antes de incorporarlas. No ampliar archivos pequeños mediante CSS.
- Declarar `width` y `height` intrínsecos en cada imagen para conservar su proporción. Mantener `alt` descriptivo y verificar el recorte responsive con `object-fit` cuando corresponda.
- Aplicar `loading="lazy"` a las tarjetas fuera de la vista inicial y `decoding="async"` a las imágenes secundarias. Evaluar por separado la imagen principal visible al cargar.
- Considerar `srcset` y `sizes` si una misma imagen necesita resoluciones distintas según viewport; medir su beneficio antes de añadir variantes.
