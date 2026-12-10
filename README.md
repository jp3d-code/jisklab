# JiskLab · FABLAB Juliaca

Portada de [jisklab.com](https://jisklab.com/) con el catálogo de talleres, el filtro por edad, los servicios de fabricación y los datos de contacto del laboratorio en Juliaca.

## Vista previa

Desde la raíz del repositorio, ejecuta este comando con Python 3.9 o superior.

```sh
python qa/vista_previa.py
```

Abre [la portada local](http://127.0.0.1:8764/). Puedes elegir otro puerto con `--puerto 8765`.

La portada, las imágenes y las fuentes se sirven desde `sitio/`. Las cinco fichas de talleres, la página de fabricación, los vídeos y el acceso de alumnos se abren desde el alojamiento existente y requieren conexión a internet.

## Edición y publicación

Edita `sitio/index.html` para actualizar el contenido. Las hojas de estilo, los scripts y las imágenes están en `sitio/assets/`. Si editas CSS o JavaScript, actualiza el parámetro `v` del enlace correspondiente en el HTML para que los navegadores descarguen la nueva versión.

La publicación en GoDaddy se hace por separado. Sube los recursos modificados a sus rutas de `assets/` y luego el `index.html` a la carpeta del dominio. Guarda una copia de la portada vigente antes del reemplazo.

La tipografía Poppins se distribuye bajo la [SIL Open Font License](sitio/assets/fonts/OFL.txt).
