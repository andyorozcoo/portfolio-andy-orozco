# Cierre técnico de PP-22 / PP-50

Registro del 04/12/2026.

Se incorporó Saltar al contenido como primer enlace enfocable de App.vue. Permanece visualmente oculto hasta recibir foco. Su activación cancela la navegación nativa del fragmento, enfoca main#contenido mediante preventScroll y lo sitúa al inicio de la ventana con desplazamiento inmediato. El destino utiliza tabindex="-1". El enlace y el foco del destino utilizan los tokens existentes.

La acción no llama a Vue Router ni modifica el historial o la URL. El ScrollSpy recibe el desplazamiento normal de la ventana. El enlace sigue siendo accesible mediante teclado y no introduce movimiento suave con prefers-reduced-motion.

## Evidencias reutilizadas

La revisión de PP-50 confirmó la jerarquía H1/H2/H3, landmarks principales, nombres accesibles, alternativas de imágenes y controles existentes. Se reutilizan las pruebas manuales satisfactorias de PP-65 para teclado, lector de pantalla, diálogos, Escape, retorno del foco, carruseles, responsive y movimiento reducido. Lighthouse registró Accessibility 100 en Desktop y Mobile en las mediciones proporcionadas por el propietario.

La procedencia y alcance de esas evidencias se documentan en [PP-65](../performance/pp-65-validation.md). No se atribuyen nuevas pruebas de navegador a esta corrección.

## Validación de la corrección

- PASS · Compilación de producción y git diff --check.
- PASS · Comprobación local del primer enlace, destino enfocable y activación del manejador con foco sin scroll implícito y desplazamiento inmediato.
- PASS · Comprobación de que el manejador no utiliza APIs de URL, historial o router.

Queda pendiente una comprobación manual puntual sobre el build final. Desde una recarga, pulsar Tab para mostrar el enlace, activarlo con Enter y confirmar el foco en main. El siguiente Tab debe alcanzar las acciones del contenido. Comprobar que el enlace se oculta al perder foco y que URL e historial conservan su estado anterior.

El cierre técnico de PP-22 / PP-50 queda sustentado por la corrección y las evidencias anteriores, con esa confirmación manual puntual pendiente.
