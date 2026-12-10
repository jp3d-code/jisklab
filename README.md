# JiskLab · FABLAB Juliaca

Sitio web del laboratorio de fabricación digital y sus talleres en Juliaca, Perú. Las nueve páginas públicas, sus fotografías, fuentes y vídeos están en `sitio/` y se sirven como archivos estáticos.

## Vista previa

Desde la raíz del repositorio, ejecuta este comando con Python 3.9 o superior.

```sh
python qa/vista_previa.py
```

Abre [la vista previa local](http://127.0.0.1:8764/). Para elegir otro puerto, añade `--puerto 8765`.

## Páginas

| Sección | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `sitio/index.html` | Catálogo de talleres filtrable por edad, vídeos y accesos a fabricación y contacto. |
| Talleres | `robotica.html`, `impresion-3d.html`, `realidad-aumentada.html`, `realidad-virtual.html`, `drones.html`, en `sitio/` | Proyectos, temarios, edades, mensualidades, horarios y consultas por taller. |
| Fabricación | `sitio/fabricacion.html` | Servicios, cotización por WhatsApp y comparación de filamentos. |
| Contacto | `sitio/contacto.html` | WhatsApp, teléfonos, horarios, dirección y Google Maps. |
| Alumnos | `sitio/alumnos.html` | Entrada al aula y ayuda para recuperar el acceso. La sesión y los materiales se gestionan en el [portal PHP](https://jisklab.com/alumnos/). |

## Actualizaciones

Edita los HTML en `sitio/`. Si cambian los precios o las edades, actualiza tanto la ficha del taller como su tarjeta en la portada. Las hojas de estilo y los scripts viven en `sitio/assets/`.

La cabecera y el pie de `index.html` son los originales para todas las páginas. Después de editar el menú o los recursos CSS y JS, ejecuta lo siguiente para sincronizar las páginas y renovar las versiones de caché.

```sh
python herramientas/actualizar_paginas.py
```

## Publicación en el alojamiento existente

Guarda una copia de los archivos que reemplazarás. Sube primero los recursos de `sitio/assets/` y después los HTML a la raíz del dominio, conservando las rutas y los archivos que ya usa el alojamiento. La carpeta `/alumnos/` sigue siendo la aplicación PHP existente. Su formulario carga `assets/css/panel.css`, que conserva los estilos del aula e incorpora el diseño de acceso. Si esa hoja ha cambiado en producción, incorpora el bloque marcado «Acceso de alumnos» a la versión vigente.

La ilustración del robot de la portada se generó para este diseño. Las imágenes de los talleres proceden de los afiches publicados por FABLAB Juliaca y los vídeos son los del sitio original. Poppins se distribuye con la [SIL Open Font License](sitio/assets/fonts/OFL.txt).
