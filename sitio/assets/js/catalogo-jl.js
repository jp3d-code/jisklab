(() => {
  const catalogo = document.querySelector('.jl-catalogo');
  if (!catalogo) return;

  const cursos = [...catalogo.querySelectorAll('.jl-curso[data-edad]')];
  const filtro = catalogo.querySelector('.jl-catalogo__filtro');
  const estado = catalogo.querySelector('[role="status"]');

  function filtrarPorEdad() {
    const edad = filtro.querySelector('input:checked').value;
    let visibles = 0;
    for (const curso of cursos) {
      curso.hidden = edad !== 'todas' && curso.dataset.edad !== edad;
      if (!curso.hidden) visibles++;
    }
    catalogo.classList.toggle('jl-catalogo--unico', visibles === 1);
    estado.textContent = visibles === 1 ? 'Se muestra un taller.' : `Se muestran ${visibles} talleres.`;
  }

  filtro.addEventListener('change', filtrarPorEdad);
  window.addEventListener('pageshow', filtrarPorEdad);
  filtrarPorEdad();
  filtro.hidden = false;

  const comparador = catalogo.querySelector('.jl-comparar');
  const selectores = [...comparador.querySelectorAll('select')];
  const resultado = comparador.querySelector('.jl-comparar__resultado');
  const aviso = comparador.querySelector('[aria-live]');
  const fichas = new Map();

  for (const curso of cursos) {
    const titulo = curso.querySelector('h3');
    const datos = new Map([['Proyecto', curso.querySelector('.jl-curso__contenido > p').textContent]]);
    for (const fila of curso.querySelectorAll('.jl-curso__datos > div')) {
      const partes = [...fila.querySelector('dd').childNodes].map(nodo => nodo.textContent.trim()).filter(Boolean);
      datos.set(fila.querySelector('dt').textContent.trim(), partes.join(' · '));
    }
    fichas.set(titulo.id, { nombre: titulo.textContent.trim(), datos, url: curso.querySelector('.jl-curso__enlace').href });
    for (const selector of selectores) selector.add(new Option(titulo.textContent.trim(), titulo.id));
  }

  function mostrarComparacion() {
    const seleccion = selectores.map(selector => fichas.get(selector.value)).filter(Boolean);
    selectores.forEach((selector, indice) => {
      const otraSeleccion = selectores[1 - indice].value;
      for (const opcion of selector.options) opcion.disabled = Boolean(opcion.value && opcion.value === otraSeleccion);
    });
    if (!seleccion.length) {
      resultado.textContent = 'Elige un taller para ver su proyecto y sus datos.';
      aviso.textContent = 'Sin talleres seleccionados.';
      return;
    }

    const tabla = document.createElement('table');
    tabla.setAttribute('aria-label', 'Comparación de talleres');
    tabla.style.setProperty('--columnas', String(seleccion.length));
    const encabezado = tabla.createTHead().insertRow();
    for (const nombre of ['Taller', ...seleccion.map(ficha => ficha.nombre)]) {
      const celda = document.createElement('th');
      celda.scope = 'col';
      celda.textContent = nombre;
      encabezado.append(celda);
    }
    const cuerpo = tabla.createTBody();
    for (const etiqueta of [...seleccion[0].datos.keys(), 'Ficha']) {
      const fila = cuerpo.insertRow();
      const cabecera = document.createElement('th');
      cabecera.scope = 'row';
      cabecera.textContent = etiqueta;
      fila.append(cabecera);
      for (const ficha of seleccion) {
        const celda = fila.insertCell();
        if (etiqueta === 'Ficha') {
          const enlace = document.createElement('a');
          enlace.href = ficha.url;
          enlace.textContent = 'Ver taller';
          enlace.setAttribute('aria-label', 'Ver el taller de ' + ficha.nombre);
          celda.append(enlace);
        } else {
          celda.textContent = ficha.datos.get(etiqueta);
        }
      }
    }
    resultado.replaceChildren(tabla);
    aviso.textContent = 'Talleres en la comparación: ' + seleccion.map(ficha => ficha.nombre).join(' y ') + '.';
  }

  comparador.addEventListener('toggle', () => {
    if (!comparador.open || resultado.hasChildNodes()) return;
    const visibles = cursos.filter(curso => !curso.hidden);
    selectores.forEach((selector, indice) => {
      selector.value = visibles[indice]?.querySelector('h3').id || '';
    });
    mostrarComparacion();
  });
  comparador.addEventListener('change', mostrarComparacion);
  comparador.hidden = false;
})();
