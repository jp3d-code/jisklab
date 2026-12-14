const dialogo = document.querySelector(".jl-dialogo");
if (dialogo && typeof dialogo.showModal === "function") {
  const reproductor = dialogo.querySelector("video");
  const titulo = dialogo.querySelector("h2");
  document.querySelectorAll("a[data-video]").forEach(enlace => {
    enlace.addEventListener("click", evento => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      evento.preventDefault();
      titulo.textContent = enlace.dataset.video;
      reproductor.setAttribute("aria-label", titulo.textContent);
      reproductor.poster = enlace.dataset.poster || enlace.querySelector("img").src;
      reproductor.src = enlace.href;
      dialogo.showModal();
      reproductor.play().catch(() => { reproductor.controls = true; });
    });
  });
  dialogo.addEventListener("close", () => {
    reproductor.pause();
    reproductor.removeAttribute("src");
    reproductor.load();
  });
}
