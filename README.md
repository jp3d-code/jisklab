# JISKLAB

Sitio web de JISKLAB, laboratorio de fabricación digital con sedes en Arequipa y Juliaca, Perú. Las nueve páginas públicas, sus fotografías, fuentes y vídeos están en `sitio/` y se sirven como archivos estáticos.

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
| Inicio | `sitio/index.html` | Carrusel de talleres con flechas, deslizamiento táctil y filtro de edad. Permite comparar dos talleres por proyecto, edad, duración y mensualidad. También incluye vídeos y accesos a fabricación y contacto. |
| Talleres | `robotica.html`, `impresion-3d.html`, `realidad-aumentada.html`, `realidad-virtual.html`, `drones.html`, en `sitio/` | Proyectos, temarios, edades, mensualidades, horarios y consultas por taller. |
| Fabricación | `sitio/fabricacion.html` | Servicios, cotización por WhatsApp y comparación de filamentos. |
| Contacto | `sitio/contacto.html` | Direcciones, mapas y consultas por WhatsApp para cada sede. Horarios de Juliaca y teléfonos de contacto. |
| Alumnos | `sitio/alumnos.html` | Entrada al aula y ayuda para recuperar el acceso. La sesión y los materiales se gestionan en el [portal PHP](https://jisklab.com/alumnos/). |

## Actualizaciones

Edita los HTML en `sitio/`. Si cambian los precios o las edades, actualiza tanto la ficha del taller como su tarjeta en la portada. Las hojas de estilo y los scripts viven en `sitio/assets/`.

La cabecera y el pie de `index.html` son los originales para todas las páginas. El bloque de sedes de la portada también se usa en Contacto. Después de editar esos bloques o los recursos CSS y JS, ejecuta lo siguiente para sincronizar las páginas y renovar las versiones de caché.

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
| Alumnos | [Vanessa Loring](https://www.pexels.com/photo/a-boy-and-girl-doing-robotic-project-7869040/) |

Las versiones WebP se sirven desde `sitio/assets/img/`. El número al final del nombre indica el ancho en píxeles. Al reemplazar una foto, actualiza `src`, `srcset` y el texto alternativo. El visor toma las imágenes del catálogo a partir de la segunda diapositiva y conserva su propio atributo `sizes` para elegir la resolución adecuada al espacio disponible.

Las fuentes se sirven desde el propio sitio, cada una con su licencia SIL Open Font License. [Poppins](sitio/assets/fonts/OFL.txt) · [Press Start 2P](sitio/assets/fonts/OFL-Press-Start-2P.txt)
