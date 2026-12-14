(() => {
  const puntos = document.querySelector(".jl-robot__puntos");
  if (!puntos) return;

  for (const boton of puntos.querySelectorAll("button")) {
    const parte = document.getElementById(boton.getAttribute("aria-controls"));
    boton.addEventListener("click", () => {
      parte.open = true;
      parte.querySelector("summary").focus({ preventScroll: true });
      const rect = parte.getBoundingClientRect();
      if (rect.bottom > window.innerHeight || rect.top < 0) {
        parte.scrollIntoView({ block: "center" });
      }
    });
    parte.addEventListener("toggle", () => {
      boton.setAttribute("aria-pressed", String(parte.open));
    });
  }
  puntos.hidden = false;
})();
