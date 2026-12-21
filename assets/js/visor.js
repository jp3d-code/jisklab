(() => {
  const visor = document.querySelector('.jl-visor');
  const cursos = [...document.querySelectorAll('.jl-catalogo__cursos .jl-curso[data-area]')];
  if (!visor || !cursos.length) return;

  const foto = visor.querySelector('.jl-visor__foto');
  const titulo = visor.querySelector('h1');
  const resumen = visor.querySelector('.jl-portada__intro');
  const accion = visor.querySelector('.jl-portada__catalogo');
  const controles = visor.querySelector('.jl-visor__controles');
  const contador = controles.querySelector('output');
  const inicio = {
    titulo: titulo.firstElementChild,
    proyecto: resumen.textContent,
    url: accion.getAttribute('href'),
    imagen: { src: foto.getAttribute('src'), srcset: foto.srcset, alt: foto.alt }
  };
  const fichas = cursos.map(curso => ({
    titulo: curso.querySelector('h3').textContent.trim(),
    proyecto: curso.querySelector('.jl-curso__resumen p').textContent,
    url: curso.querySelector('.jl-curso__enlace').getAttribute('href'),
    imagen: curso.querySelector('.jl-curso__foto')
  }));
  // La primera vista presenta el laboratorio. Después se puede recorrer cada curso.
  const vistas = [inicio, ...fichas];
  let actual = 0;
  function mostrar(indice) {
    actual = (indice + vistas.length) % vistas.length;
    const vista = vistas[actual];
    foto.srcset = vista.imagen.srcset;
    foto.src = vista.imagen.src;
    foto.alt = vista.imagen.alt;
    titulo.replaceChildren(vista.titulo);
    resumen.textContent = vista.proyecto;
    accion.href = vista.url;
    accion.textContent = actual === 0 ? 'Ver cursos' : 'Ver curso';
    contador.textContent = actual === 0 ? 'Inicio' : 'Curso ' + actual + ' de ' + fichas.length;
    contador.style.setProperty('--posicion', (actual + 1) * 100 / vistas.length + '%');
  }
  controles.querySelectorAll('[data-paso]').forEach(boton => {
    boton.addEventListener('click', () => mostrar(actual + Number(boton.dataset.paso)));
  });

  let inicioToque;
  visor.addEventListener('touchstart', event => {
    inicioToque = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  visor.addEventListener('touchend', event => {
    if (!inicioToque) return;
    const dx = event.changedTouches[0].clientX - inicioToque.clientX;
    const dy = event.changedTouches[0].clientY - inicioToque.clientY;
    inicioToque = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) mostrar(actual - Math.sign(dx));
  }, {passive: true});
  mostrar(0);
  controles.hidden = false;
})();
