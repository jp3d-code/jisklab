# JISKLAB

Sitio web de JISKLAB, laboratorio de fabricación digital con sedes en Arequipa y Juliaca, Perú. Las 16 páginas públicas, sus fotografías, fuentes y vídeos están en `sitio/` y se sirven como archivos estáticos.

- **Arequipa** · Av. Porongoche #207
- **Juliaca** · Urb. La Rinconada, 2da etapa, B-20, Puno

## Vista previa

Desde la raíz del repositorio, ejecuta este comando con Python 3.9 o superior.

```sh
python qa/vista_previa.py
```

Abre [la vista previa local](http://127.0.0.1:8764/). Para elegir otro puerto, añade `--puerto 8765`.

## Páginas

| Sección | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `sitio/index.html` | Carrusel con 12 cursos, flechas, deslizamiento táctil y filtros por categoría. Compara dos cursos por proyecto, público, modalidad, duración y precio. |
| Niños | `robotica.html`, `dron-para-ninos.html`, `robotica-para-ninos.html`, `realidad-virtual-para-ninos.html` | Robótica básica e intermedia, dron básico y animación RA/RV. Presencial, 8 sesiones de 2 h, S/ 180 al mes. |
| Generales | `impresion-3d.html`, `realidad-aumentada.html`, `realidad-virtual.html`, `drones.html` | Impresión 3D, realidad aumentada y virtual con Blender y dron intermedio. Semipresencial, 8 sesiones de 3 h, S/ 250 al mes. |
| Ingeniería | `autocad-3d-basico.html`, `autocad-3d-tuberias.html`, `inventor-3d.html`, `realidad-virtual-ingenieria.html` | AutoCAD, tuberías, estructuras con Inventor y realidad virtual. Virtual para Latinoamérica, 8 sesiones de 3 h, US$ 85 por los dos meses. |
| Fabricación | `sitio/fabricacion.html` | Servicios, cotización por WhatsApp y comparación de filamentos. |
| Contacto | `sitio/contacto.html` | Direcciones y mapas de ambas sedes, consultas de horarios y vacantes por WhatsApp al +51 936 981 010 o al +51 951 890 330. |
| Alumnos | `sitio/alumnos.html` | Entrada al aula y ayuda para recuperar el acceso. La sesión y los materiales se gestionan en el [portal PHP](https://jisklab.com/alumnos/). |

El menú principal ofrece Inicio, Cursos, Kits de robótica y Nosotros. Las dos últimas opciones llevan al catálogo de kits y a la presentación del laboratorio en la portada. Fabricación, Contacto y el Área de alumnos se mantienen en el pie de todas las páginas.

## Kits de robótica

Las tres imágenes originales de JISKLAB se guardan en `sitio/assets/img/kits/`. Las tarjetas de `index.html#kits` muestran Soccer, MiniZumo y seguidor de línea en ese orden. Para actualizar los precios, edita los importes de `.jl-kit__precio` en la portada y ejecuta el comando de actualización. El chat usará los mismos precios. La preventa es exclusiva de los cursos.

## Chat de JISKLAB

El botón de ayuda abre un asistente local en las 16 páginas públicas. Reconoce preguntas frecuentes sobre cursos, precios, edades, horarios, direcciones, acceso al aula y fabricación. En cada ficha reconoce el curso seleccionado. Los horarios y las vacantes se confirman con el equipo por WhatsApp.

Las respuestas usan reglas en `sitio/assets/js/chat-jl.js`. La conversación solo se mantiene en memoria durante la visita a la página. Al seguir un enlace a WhatsApp se abre un borrador con el tema y la sede, sin copiar el historial ni el texto libre. El visitante decide si envía el mensaje.

Al editar temarios, fichas o tarjetas, ejecuta el comando de actualización de abajo. Regenera `sitio/assets/js/cursos-jl.js` con el catálogo y sus tarifas. Para cambios de sedes, teléfonos o filamentos, revisa también las respuestas de `chat-jl.js`.

## Actualizaciones

Edita los HTML en `sitio/`. Si cambian los precios o las edades, actualiza tanto la ficha del taller como su tarjeta en la portada. Las hojas de estilo y los scripts viven en `sitio/assets/`.

Las categorías `ninos`, `generales` e `ingenieria` corresponden al atributo `data-area` y al parámetro `?categoria=` de los enlaces del pie. El visor usa `data-resumen`. Al cambiar el catálogo, revisa también los cursos relacionados y los datos estructurados de cada ficha.

La preventa del 25 % termina al finalizar el 30 de diciembre de 2026 en Perú. El aviso del inicio permanece hasta el 5 de enero de 2027 inclusive. Las fechas de corte se gestionan en `sitio/assets/js/preventa.js`. Para cambiar el porcentaje, edita el valor en negrita de la franja de preventa de index.html. El comando de actualización calcula los precios de tarjetas y fichas, actualiza el enlace de WhatsApp y regenera los datos del chat. El comparador y el asistente leen el porcentaje de esa misma franja. En campañas nuevas, revisa también las fechas y los mensajes de WhatsApp. Sin JavaScript se muestra la tarifa regular.

La cabecera y el pie de `index.html` son los originales para todas las páginas. El bloque de sedes de la portada también se usa en Contacto. Después de editar esos bloques, el CSS, los scripts o los vídeos, ejecuta lo siguiente para sincronizar las páginas y renovar las versiones de caché.

```sh
python herramientas/actualizar_paginas.py
```

## Publicación en el alojamiento existente

Guarda una copia de los archivos que reemplazarás. Sube primero los recursos de `sitio/assets/` y después los HTML a la raíz del dominio, conservando las rutas y los archivos que ya usa el alojamiento. La carpeta `/alumnos/` sigue siendo la aplicación PHP existente. Su formulario carga `assets/css/panel.css`, que conserva los estilos del aula e incorpora el diseño de acceso. Si esa hoja ha cambiado en producción, incorpora el bloque marcado «Acceso de alumnos» a la versión vigente.

## Fotografías y créditos

Las fotografías ilustran las actividades y proceden de [Pexels](https://www.pexels.com/license/). Los vídeos y la identidad gráfica proceden de JISKLAB. El ejemplo interactivo del robot amarillo utiliza una ilustración generada para este diseño.

| Uso | Fotografía original |
| --- | --- |
| Diseño e impresión 3D | [Jakub Zerdzicki](https://www.pexels.com/photo/close-up-of-3d-printer-in-action-with-orange-detail-31357903/) |
| Realidad aumentada | [Tima Miroshnichenko](https://www.pexels.com/photo/person-holding-black-iphone-6474473/) |
| Realidad virtual | [SHVETS production](https://www.pexels.com/photo/a-man-with-a-virtual-reality-headset-and-controllers-7562023/) |
| Drones y contacto | [Callum Hilton](https://www.pexels.com/photo/small-white-drone-with-camera-in-flight-7803253/) |
| Robótica | [Vanessa Loring](https://www.pexels.com/photo/a-person-doing-his-project-7869034/) |
| Portada | [Vanessa Loring](https://www.pexels.com/photo/kids-sitting-at-the-table-7868826/) |
| Fresado CNC | [cottonbro studio](https://www.pexels.com/photo/close-up-shot-of-cnc-machine-7480240/) |
| Filamentos | [Jakub Zerdzicki](https://www.pexels.com/photo/colorful-3d-printing-threads-on-spools-19376296/) |
| Alumnos y Robótica para niños | [Vanessa Loring](https://www.pexels.com/photo/a-boy-and-girl-doing-robotic-project-7869040/) |
| Dron para niños | [Orhan Pergel](https://www.pexels.com/photo/close-up-of-man-with-drone-and-controller-18914159/) |
| Realidad virtual para niños | [Vanessa Loring](https://www.pexels.com/photo/little-girl-in-vr-headset-7869238/) |
| AutoCAD 3D básico | [ThisIsEngineering](https://www.pexels.com/photo/man-in-front-of-the-computer-3913017/) |
| AutoCAD 3D para tuberías | [ThisIsEngineering](https://www.pexels.com/photo/engineer-working-in-office-19895882/) |
| Inventor 3D | [William Warby](https://www.pexels.com/photo/close-up-of-chrome-gear-mechanism-with-cogs-19703747/) |
| Realidad virtual para ingeniería | [Vitaly Gariev](https://www.pexels.com/photo/a-woman-using-a-vr-set-while-sitting-at-a-desk-in-an-office-20955069/) |

Las versiones WebP se sirven desde `sitio/assets/img/`. El número al final del nombre indica el ancho en píxeles. Al reemplazar una foto, actualiza `src`, `srcset` y el texto alternativo. La galería muestra primero la portada y después los 12 cursos. Permite navegar con las flechas o deslizando sobre la foto. Toma las imágenes del catálogo a partir de la segunda diapositiva y conserva su propio atributo `sizes` para elegir la resolución adecuada al espacio disponible.

Las fuentes se sirven desde el propio sitio, cada una con su licencia SIL Open Font License. [Poppins](sitio/assets/fonts/OFL.txt) · [Press Start 2P](sitio/assets/fonts/OFL-Press-Start-2P.txt)
