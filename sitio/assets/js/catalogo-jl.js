(() => {
  const catalogo = document.querySelector('.jl-catalogo');
  if (!catalogo) return;

  const filtro = catalogo.querySelector('.jl-catalogo__filtro');
  const cursos = catalogo.querySelectorAll('.jl-curso[data-edad]');
  const estado = catalogo.querySelector('[role="status"]');

  function mostrarSeleccion() {
    const edad = filtro.querySelector('input:checked').value;
    let visibles = 0;
    for (const curso of cursos) {
      curso.hidden = edad !== 'todas' && curso.dataset.edad !== edad;
      if (!curso.hidden) visibles += 1;
    }
    estado.textContent = visibles === 1 ? 'Se muestra un taller.' : `Se muestran ${visibles} talleres.`;
  }

  filtro.addEventListener('change', mostrarSeleccion);
  window.addEventListener('pageshow', mostrarSeleccion);
  mostrarSeleccion();
  filtro.hidden = false;
})();
