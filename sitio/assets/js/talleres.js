const controlTemario = document.querySelector('.jl-ficha__guia button');
const temas = [...document.querySelectorAll('.jl-ficha__temas details')];

if (controlTemario && temas.length > 1) {
  const todosAbiertos = () => temas.every(tema => tema.open);
  const actualizarControl = () => {
    const abiertos = todosAbiertos();
    controlTemario.textContent = abiertos ? 'Cerrar todos los temas' : 'Ver todo el temario';
    controlTemario.setAttribute('aria-expanded', String(abiertos));
  };

  controlTemario.addEventListener('click', () => {
    const abrir = !todosAbiertos();
    for (const tema of temas) tema.open = abrir;
  });
  for (const tema of temas) tema.addEventListener('toggle', actualizarControl);
  actualizarControl();
  controlTemario.hidden = false;
}
