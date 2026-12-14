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
| Inicio | `sitio/index.html` | Carrusel con 12 talleres, flechas, deslizamiento táctil y filtros por edad o área. Permite comparar dos talleres por proyecto, edad, duración y precio. También incluye vídeos y accesos a fabricación y contacto. |
| Talleres | `robotica.html`, `impresion-3d.html`, `realidad-aumentada.html`, `realidad-virtual.html`, `drones.html`, en `sitio/` | Proyectos, temarios, edades, mensualidades, horarios y consultas por taller. |
| Talleres de 7 a 12 años | `dron-para-ninos.html`, `robotica-para-ninos.html`, `realidad-virtual-para-ninos.html` | Dron, robótica con bloques y creación de juegos en realidad virtual. |
| Ingeniería | `autocad-3d-basico.html`, `autocad-3d-tuberias.html`, `inventor-3d.html`, `realidad-virtual-ingenieria.html` | Modelado y planos, tuberías, ensamblajes y simulación industrial. |
| Fabricación | `sitio/fabricacion.html` | Servicios, cotización por WhatsApp y comparación de filamentos. |
| Contacto | `sitio/contacto.html` | Direcciones, mapas y consultas por WhatsApp para cada sede. Horarios de Juliaca y teléfonos de contacto. |
| Alumnos | `sitio/alumnos.html` | Entrada al aula y ayuda para recuperar el acceso. La sesión y los materiales se gestionan en el [portal PHP](https://jisklab.com/alumnos/). |

## Actualizaciones

Edita los HTML en `sitio/`. Si cambian los precios o las edades, actualiza tanto la ficha del taller como su tarjeta en la portada. Las hojas de estilo y los scripts viven en `sitio/assets/`.

Los siete cursos de los folletos de JP3D conservan la duración y el precio pendientes de confirmación. El filtro de 7 a 13 años incluye los talleres de 7 a 12 y cada ficha indica su intervalo exacto. Los cuatro cursos de ingeniería tienen su propio filtro hasta que se indiquen edades. Al confirmar estos datos revisa también los campos `data-edad` y `data-resumen`, las tarjetas de talleres relacionados y los datos estructurados de cada ficha.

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
| Alumnos y Robótica para niños | [Vanessa Loring](https://www.pexels.com/photo/a-boy-and-girl-doing-robotic-project-7869040/) |
| Dron para niños | [Orhan Pergel](https://www.pexels.com/photo/close-up-of-man-with-drone-and-controller-18914159/) |
| Realidad virtual para niños | [Vanessa Loring](https://www.pexels.com/photo/little-girl-in-vr-headset-7869238/) |
| AutoCAD 3D básico | [ThisIsEngineering](https://www.pexels.com/photo/man-in-front-of-the-computer-3913017/) |
| AutoCAD 3D para tuberías | [ThisIsEngineering](https://www.pexels.com/photo/engineer-working-in-office-19895882/) |
| Inventor 3D | [William Warby](https://www.pexels.com/photo/close-up-of-chrome-gear-mechanism-with-cogs-19703747/) |
| Realidad virtual para ingeniería | [Vitaly Gariev](https://www.pexels.com/photo/a-woman-using-a-vr-set-while-sitting-at-a-desk-in-an-office-20955069/) |

Las versiones WebP se sirven desde `sitio/assets/img/`. El número al final del nombre indica el ancho en píxeles. Al reemplazar una foto, actualiza `src`, `srcset` y el texto alternativo. El visor toma las imágenes del catálogo a partir de la segunda diapositiva y conserva su propio atributo `sizes` para elegir la resolución adecuada al espacio disponible.

Las fuentes se sirven desde el propio sitio, cada una con su licencia SIL Open Font License. [Poppins](sitio/assets/fonts/OFL.txt) · [Press Start 2P](sitio/assets/fonts/OFL-Press-Start-2P.txt)
