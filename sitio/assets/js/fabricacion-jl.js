(() => {
  const form = document.querySelector(".fab-form");
  if (!form) return;

  const servicio = form.querySelector("#fab-servicio");
  const cantidad = form.querySelector("#fab-cantidad");
  const detalles = form.querySelector("#fab-detalles");
  const mensaje = form.elements.namedItem("text");
  const ejemploInicial = detalles.placeholder;
  const mostrarEjemplo = () => {
    detalles.placeholder = servicio.selectedOptions[0]?.dataset.ejemplo || ejemploInicial;
  };

  form.hidden = false;
  document.getElementById("fab-contacto-directo").hidden = true;
  servicio.addEventListener("change", mostrarEjemplo);
  mostrarEjemplo();
  document.querySelectorAll(".fab-servicio [data-servicio]").forEach(enlace => {
    enlace.addEventListener("click", evento => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      servicio.value = enlace.dataset.servicio;
      mostrarEjemplo();
      document.getElementById("cotizar").scrollIntoView();
      servicio.focus({ preventScroll: true });
    });
  });

  detalles.addEventListener("input", () => detalles.setCustomValidity(""));
  form.addEventListener("submit", evento => {
    const descripcion = detalles.value.trim();
    if (!descripcion) {
      evento.preventDefault();
      detalles.setCustomValidity("Cuéntanos brevemente qué necesitas fabricar.");
      detalles.reportValidity();
      return;
    }
    mensaje.value = [
      "Hola FABLAB Juliaca, quisiera cotizar un trabajo de fabricación.",
      "Servicio: " + servicio.value,
      "Cantidad de piezas: " + cantidad.value,
      "Mi proyecto: " + descripcion
    ].join("\n");
  });
})();
