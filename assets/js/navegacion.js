(() => {
  const cabecera = document.querySelector('.jl-cabecera');
  const boton = cabecera.querySelector('.jl-cabecera__boton');
  const cursos = cabecera.querySelector('.jl-menu');
  const movil = window.matchMedia('(max-width: 52rem)');
  const abierto = () => boton.getAttribute('aria-expanded') === 'true';

  function mostrarMenu(abrir) {
    if (!abrir) cursos.open = false;
    boton.setAttribute('aria-expanded', String(abrir));
    boton.querySelector('span').textContent = abrir ? 'Cerrar' : 'Menú';
    boton.querySelector('path').setAttribute('d', abrir ? 'M5 5l14 14M5 19L19 5' : 'M3 5h18M3 12h18M3 19h18');
  }

  // En la portada, resalta el destino del enlace, también al volver con el navegador.
  if (document.getElementById('kits')) {
    const inicio = cabecera.querySelector('nav > a');
    const destinos = new Map([
      ['#talleres', cursos],
      ...[...cabecera.querySelectorAll('nav > a[href*="#"]')].map(a => [a.hash, a])
    ]);
    function marcarDestino() {
      inicio.removeAttribute('aria-current');
      for (const destino of destinos.values()) destino.removeAttribute('aria-current');
      const actual = destinos.get(location.hash);
      if (actual) actual.setAttribute('aria-current', 'location');
      else inicio.setAttribute('aria-current', 'page');
    }
    window.addEventListener('hashchange', marcarDestino);
    marcarDestino();
  }

  boton.hidden = false;
  boton.addEventListener('click', () => mostrarMenu(!abierto()));
  movil.addEventListener('change', () => mostrarMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (cursos.open) {
      cursos.open = false;
      cursos.querySelector('summary').focus();
    } else if (abierto()) {
      mostrarMenu(false);
      boton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!cabecera.contains(event.target) || event.target.closest('a')) mostrarMenu(false);
    else if (!cursos.contains(event.target)) cursos.open = false;
  });
  cabecera.addEventListener('focusout', event => {
    if (!event.relatedTarget) return;
    if (!cabecera.contains(event.relatedTarget)) mostrarMenu(false);
    else if (!cursos.contains(event.relatedTarget)) cursos.open = false;
  });
})();
