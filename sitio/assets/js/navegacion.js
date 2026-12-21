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
