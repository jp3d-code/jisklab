(() => {
  const catalogo = document.querySelector('.jl-catalogo');
  if (!catalogo) return;

  const cursos = [...catalogo.querySelectorAll('.jl-curso[data-edad]')];
  const filtro = catalogo.querySelector('.jl-catalogo__filtro');
  const estado = catalogo.querySelector('[role="status"]');
  const pista = catalogo.querySelector('.jl-catalogo__cursos');
  const controles = catalogo.querySelector('.jl-catalogo__controles');
  const posicion = controles.querySelector('.jl-catalogo__posicion');
  const anterior = controles.querySelector('.jl-catalogo__anterior');
  const siguiente = controles.querySelector('.jl-catalogo__siguiente');
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visibles = [];
  let porVista = 1;
  let paso = 1;
  let inicio = 0;
  let destino = null;

  function actualizarControles() {
    const ultimo = visibles.length - porVista;
    inicio = Math.max(0, Math.min(ultimo, Math.round(pista.scrollLeft / paso)));
    if (destino !== null && Math.abs(pista.scrollLeft - destino * paso) < 1) destino = null;

    const fin = inicio + porVista;
    const rango = porVista === 1 ? String(fin) : `${inicio + 1}–${fin}`;
    const texto = `${rango} de ${visibles.length}`;
    if (texto === posicion.textContent) return;
    posicion.textContent = texto;
    anterior.setAttribute('aria-disabled', String(inicio === 0));
    siguiente.setAttribute('aria-disabled', String(fin === visibles.length));
    const nombres = visibles.slice(inicio, fin).map(curso => curso.querySelector('h3').textContent);
    estado.textContent = texto + '. ' + nombres.join(', ') + '.';
  }

  function medir() {
    const columnas = Number(getComputedStyle(pista).getPropertyValue('--por-vista')) || 1;
    porVista = Math.min(columnas, visibles.length);
    controles.hidden = porVista === visibles.length;
    if (controles.hidden) {
      pista.removeAttribute('tabindex');
      pista.removeAttribute('aria-roledescription');
    } else {
      pista.tabIndex = 0;
      pista.setAttribute('aria-roledescription', 'carrusel');
    }
    paso = controles.hidden ? 1 : (pista.scrollWidth - pista.clientWidth) / (visibles.length - porVista);
    destino = null;
    actualizarControles();
  }

  function irA(indice) {
    destino = Math.max(0, Math.min(indice, visibles.length - porVista));
    pista.scrollTo({ left: destino * paso, behavior: reducirMovimiento.matches ? 'instant' : 'smooth' });
  }

  anterior.addEventListener('click', () => irA((destino ?? inicio) - 1));
  siguiente.addEventListener('click', () => irA((destino ?? inicio) + 1));
  pista.addEventListener('scroll', actualizarControles, { passive: true });
  pista.addEventListener('wheel', () => { destino = null; }, { passive: true });

  // El navegador gestiona el deslizamiento táctil. Con el ratón se arrastra la foto.
  let arrastre = null;
  pista.addEventListener('pointerdown', evento => {
    destino = null;
    if (controles.hidden || evento.pointerType !== 'mouse' || evento.button !== 0 ||
        !evento.target.matches('.jl-curso__foto')) return;
    evento.preventDefault();
    pista.setPointerCapture(evento.pointerId);
    arrastre = { x: evento.clientX, izquierda: pista.scrollLeft, indice: inicio };
    pista.classList.add('jl-catalogo__cursos--arrastrando');
  });
  pista.addEventListener('pointermove', evento => {
    if (!arrastre || !pista.hasPointerCapture(evento.pointerId)) return;
    pista.scrollLeft = arrastre.izquierda + arrastre.x - evento.clientX;
  });
  pista.addEventListener('lostpointercapture', () => {
    if (!arrastre) return;
    const distancia = pista.scrollLeft - arrastre.izquierda;
    const pasos = Math.abs(distancia) < paso * .15
      ? 0
      : Math.sign(distancia) * Math.max(1, Math.round(Math.abs(distancia) / paso));
    pista.classList.remove('jl-catalogo__cursos--arrastrando');
    irA(arrastre.indice + pasos);
    arrastre = null;
  });

  catalogo.addEventListener('keydown', evento => {
    if ((evento.target !== pista && !controles.contains(evento.target)) ||
        evento.altKey || evento.ctrlKey || evento.metaKey) return;
    const actual = destino ?? inicio;
    const teclas = { ArrowLeft: actual - 1, ArrowRight: actual + 1, Home: 0, End: visibles.length - porVista };
    if (!Object.hasOwn(teclas, evento.key)) return;
    evento.preventDefault();
    irA(teclas[evento.key]);
  });

  function aplicarFiltro() {
    const opcion = filtro.querySelector('input:checked').value;
    for (const curso of cursos) {
      const { edad, area } = curso.dataset;
      const infantil = opcion === '7-13' && edad === '7-12';
      curso.hidden = !(opcion === 'todas' || edad === opcion || area === opcion || infantil);
    }
    visibles = cursos.filter(curso => !curso.hidden);
    catalogo.classList.toggle('jl-catalogo--unico', visibles.length === 1);
    pista.scrollTo({ left: 0, behavior: 'instant' });
    medir();
  }

  catalogo.classList.add('jl-catalogo--carrusel');
  filtro.addEventListener('change', aplicarFiltro);
  window.addEventListener('pageshow', evento => {
    if (evento.persisted) medir();
    else if (filtro.querySelector('input:checked').value !== 'todas') aplicarFiltro();
  });
  aplicarFiltro();
  filtro.hidden = false;
  if ('ResizeObserver' in window) new ResizeObserver(medir).observe(pista);
  else window.addEventListener('resize', medir);

  const comparador = catalogo.querySelector('.jl-comparar');
  const selectores = [...comparador.querySelectorAll('select')];
  const resultado = comparador.querySelector('.jl-comparar__resultado');
  const aviso = comparador.querySelector('[aria-live]');
  const fichas = new Map();

  for (const curso of cursos) {
    const titulo = curso.querySelector('h3');
    const datos = new Map([['Proyecto', curso.querySelector('.jl-curso__resumen p').textContent]]);
    for (const fila of curso.querySelectorAll('.jl-curso__datos > div')) {
      const partes = [...fila.querySelector('dd').childNodes].map(nodo => nodo.textContent.trim()).filter(Boolean);
      const etiqueta = fila.querySelector('dt').textContent.trim();
      const valor = partes.join(' · ');
      if (etiqueta === 'Mensualidad') datos.set('Precio', valor + ' al mes');
      else datos.set(etiqueta, valor);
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
    const primero = Math.min(inicio, Math.max(0, visibles.length - 2));
    selectores.forEach((selector, indice) => {
      selector.value = visibles[primero + indice]?.querySelector('h3').id || '';
    });
    mostrarComparacion();
  });
  comparador.addEventListener('change', mostrarComparacion);
  comparador.hidden = false;
})();
