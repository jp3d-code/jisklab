// La preventa termina al finalizar el 30 de diciembre en Perú.
(() => {
  const fin = Date.parse('2026-12-31T00:00:00-05:00');
  const finAviso = Date.parse('2027-01-06T00:00:00-05:00');
  const clases = document.documentElement.classList;
  let temporizador;

  function actualizar() {
    clearTimeout(temporizador);
    const ahora = Date.now();
    const vigente = ahora < fin;
    const restante = (vigente ? fin : finAviso) - ahora;
    clases.toggle('inicio-activo', !vigente && ahora < finAviso);
    if (clases.contains('preventa-activa') !== vigente) {
      clases.toggle('preventa-activa', vigente);
      document.dispatchEvent(new Event('preventa-cambio'));
    }
    if (restante > 0) temporizador = setTimeout(actualizar, Math.min(restante, 86400000));
  }

  actualizar();
  window.addEventListener('pageshow', actualizar);
  document.addEventListener('visibilitychange', actualizar);
})();
