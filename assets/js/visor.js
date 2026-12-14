(() => {
  const visor = document.querySelector(".jl-visor");
  const cursos = [...document.querySelectorAll(".jl-curso")];
  if (!visor || cursos.length < 2) return;

  const foto = visor.querySelector(".jl-visor__foto");
  const ficha = visor.querySelector(".jl-visor__ficha");
  const controles = visor.querySelector(".jl-visor__controles");
  const contador = controles.querySelector("output");
  const inicial = { imagen: foto.getAttribute("src"), descripcion: foto.alt };
  const talleres = cursos.map(curso => ({
    titulo: curso.querySelector("h3").textContent.trim(),
    url: curso.querySelector(".jl-curso__enlace").getAttribute("href"),
    imagen: curso.querySelector(".jl-curso__foto").getAttribute("src")
  }));
  const primero = talleres.findIndex(taller => taller.url === ficha.getAttribute("href"));
  let actual = Math.max(primero, 0);

  function mostrar(indice) {
    actual = (indice + talleres.length) % talleres.length;
    const taller = talleres[actual];
    foto.src = actual === primero ? inicial.imagen : taller.imagen;
    foto.alt = actual === primero ? inicial.descripcion : "";
    ficha.href = taller.url;
    ficha.setAttribute("aria-label", "Ver taller de " + taller.titulo);
    ficha.querySelector("span").textContent = taller.titulo;
    contador.textContent = (actual + 1) + " / " + talleres.length;
  }

  controles.querySelectorAll("button[data-paso]").forEach(boton => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)));
  });
  contador.textContent = (actual + 1) + " / " + talleres.length;
  controles.hidden = false;
})();
