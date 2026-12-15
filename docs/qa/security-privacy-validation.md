# Validación de seguridad y privacidad de PP-23 / PP-51

La configuración de Vercel declara `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` y `X-Frame-Options: DENY` a todas las rutas. Incluye nueve reescrituras para rutas heredadas y una para los casos de estudio. La comprobación efectiva de las cabeceras en las respuestas de Vercel se realizará durante PP-29. CSP, COOP y Trusted Types quedan pospuestos.

## Evidencias públicas

- **Videos de MatchGo.** Se revisaron fotogramas a lo largo de las seis grabaciones y las escenas de inicio de sesión, cuenta, equipos y chat. El propietario del portafolio confirmó que los nombres, las fotos de perfil y los mensajes pertenecen a la demostración y autorizó su publicación. El correo administrativo usa el dominio de demostración y la contraseña permanece enmascarada en las tomas revisadas. Los seis MP4 carecen de pista de audio. Se publican los seis videos del ZIP y una portada derivada de cada uno.
- **MatchGo.** Se revisaron individualmente a resolución completa las diez capturas WebP publicables y sus dos miniaturas. No se vieron correos, teléfonos, documentos de identidad, credenciales, tokens ni rostros identificables. El inicio de sesión muestra campos vacíos. Las capturas de reservas, retos e invitaciones muestran nombres de equipos y recintos, horarios y precios. El chat muestra un mensaje breve sin nombre personal. Algunas vistas registran datos etiquetados como demo o pruebas. Sigue pendiente confirmar con el equipo que los demás registros y el mensaje son de demostración o publicables. Si fueran reales y no estuvieran autorizados, sustituir esas capturas por ejemplos antes del despliegue.
  - Las dos capturas Web incorporadas muestran configuración de horarios y tarifas, y un reporte con un nombre de recinto e ingresos estimados. La captura de reportes incluye una barra de navegador con una ruta local. Confirma que esos registros sean de demostración o publicables antes del despliegue. La autorización documentada para los videos cubre ese conjunto de grabaciones.
- **CR Homes Realty.** El propietario del portafolio confirmó que Adam, responsable de Flameware Technologies, autorizó la publicación en el portafolio de las cuatro capturas existentes. El alcance se limita a las versiones WebP revisadas de la ficha pública, el registro de propiedad, la creación de oferta y el detalle administrativo, incluida la miniatura derivada de la ficha pública. Las fotografías de propiedades se muestran como parte de esas capturas. El código, los datos de clientes, las versiones con datos visibles y la reutilización de las fotografías fuera de las capturas quedan fuera de este alcance.
  - La revisión a resolución completa confirmó que la ficha pública omite la ubicación y que el detalle administrativo oculta la dirección exacta, el folio real y el mapa. El formulario de registro está vacío y el de oferta muestra valores de ejemplo como marcadores de campo. Las vistas autorizadas conservan las imágenes, el precio y el contador visibles de la ficha, además de los campos y menús administrativos. No se observaron credenciales, datos de contacto personales ni coordenadas visibles.
  - Los cinco archivos WebP carecen de bloques de metadatos EXIF o XMP. Las versiones revisadas son las que se distribuyen desde `public/` y se pueden abrir directamente por URL.
- **CV y formación.** Se mantienen las evidencias de PP-21 y PP-51. Los CV contienen enlaces de contacto y un adjunto de procedencia C2PA. La revisión estructural anterior no detectó acciones JavaScript ni Launch, y no certificó el texto completo ni el adjunto. La copia pública del Diplomado conserva la cédula tapada y las firmas y referencias académicas aprobadas.
- **Fotografías grupales.** El propietario aportó la foto de InfoContexto y las dos fotos universitarias añadidas al carrusel. Son WebP con personas identificables. La foto del equipo de Promoción Estudiantil muestra una placa vehicular al fondo y la de InfoContexto muestra el código de la pantalla de presentación. Antes del despliegue, confirma los permisos de las personas y revisa si corresponde ocultar la placa o el código.
- **Perfil personal de GitHub.** El build de la interfaz web carece del enlace al perfil. Se conserva GitHub como competencia técnica. Los README y los CV quedan fuera de la retirada, según el alcance aprobado.

## Historial y alcance

PP-21 retiró `beto-login.png`, `beto-preview.jpg` y `beto-preview.png` del árbol publicado por contener datos personales. Los archivos siguen en commits alcanzables desde la rama actual. El CV anterior también permanece en el historial. Si se va a exponer ese historial, resolver primero el alcance de la exposición y el tratamiento de esas versiones. Esto es independiente del despliegue estático del árbol actual. El historial no se modificó.

La búsqueda local anterior de patrones frecuentes de secretos en texto versionado y 114 commits alcanzables no arrojó coincidencias. No cubre secretos en binarios ni referencias remotas ausentes.

## Auditoría de dependencias

Resultados verificados manualmente por el propietario:

| Comprobación | Resultado |
| --- | --- |
| Auditoría inicial | 6 vulnerabilidades de gravedad alta |
| Corrección | `npm audit fix`, sin `--force` |
| Auditoría posterior | 0 vulnerabilidades en 55 paquetes auditados |
| Cambios de paquetes | 3 añadidos y 24 modificados |
| Versión de Vite | 8.4.1 |

En la validación de V2.0, `npm audit` informó 0 vulnerabilidades en 105 paquetes. Consulta el [acta de validación](release-validation.md).

## Comprobaciones

PP-51 verificó localmente el JSON de Vercel, las cabeceras y las nueve reescrituras de esa versión. Tras la corrección de dependencias, el propietario confirmó que `npm run build` terminó correctamente con 56 módulos transformados en 586 ms y que `git diff --check` fue satisfactorio. El recorrido de PP-65 sigue siendo la referencia funcional y la validación de V2.0 amplía la cobertura a los casos de estudio.
