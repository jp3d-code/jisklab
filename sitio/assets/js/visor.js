(() => {
  const visor = document.querySelector(".jl-visor");
  const cursos = [...document.querySelectorAll(".jl-curso")];
  if (!visor || cursos.length < 2) return;

  const foto = visor.querySelector(".jl-visor__foto");
  const ficha = visor.querySelector(".jl-visor__ficha");
  const resumen = visor.querySelector(".jl-visor__titulo p");
  const controles = visor.querySelector(".jl-visor__controles");
  const contador = controles.querySelector("output");
  const inicial = { src: foto.getAttribute("src"), srcset: foto.srcset, alt: foto.alt };
  const talleres = cursos.map(curso => ({
    titulo: curso.querySelector("h3").textContent.trim(),
    url: curso.querySelector(".jl-curso__enlace").getAttribute("href"),
    imagen: curso.querySelector(".jl-curso__foto"),
    tema: curso.dataset.resumen,
    ingenieria: curso.dataset.area === "ingenieria",
    edad: curso.querySelector(".jl-curso__datos dd").textContent.trim(),
    duracion: curso.querySelector(".jl-curso__datos > div:nth-child(2) dd").firstChild.textContent.trim()
  }));
  const primero = talleres.findIndex(taller => taller.url === ficha.getAttribute("href"));
  let actual = Math.max(primero, 0);

  function mostrar(indice) {
    actual = (indice + talleres.length) % talleres.length;
    const taller = talleres[actual];
    // El visor conserva su propio sizes aunque comparta los archivos con el catálogo.
    const imagen = actual === primero ? inicial : taller.imagen;
    foto.srcset = imagen.srcset;
    foto.src = imagen.src;
    foto.alt = imagen.alt;
    ficha.href = taller.url;
    ficha.setAttribute("aria-label", "Ver taller de " + taller.titulo);
    ficha.querySelector("span").textContent = taller.titulo;
    resumen.textContent = [taller.ingenieria ? "" : taller.edad, taller.tema || taller.duracion].filter(Boolean).join(" · ");
    contador.textContent = (actual + 1) + " / " + talleres.length;
  }

  controles.querySelectorAll("button[data-paso]").forEach(boton => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)));
  });
  mostrar(actual);
  controles.hidden = false;
})();
