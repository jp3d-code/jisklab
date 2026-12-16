(() => {
  const visor = document.querySelector(".jl-visor");
  const cursos = [...document.querySelectorAll(".jl-catalogo__cursos .jl-curso[data-area]")];
  if (!visor || cursos.length < 2) return;

  const foto = visor.querySelector(".jl-visor__foto");
  const ficha = visor.querySelector(".jl-visor__ficha");
  const resumen = visor.querySelector(".jl-visor__titulo p");
  const controles = visor.querySelector(".jl-visor__controles");
  const contador = controles.querySelector("output");
  const inicial = { src: foto.getAttribute("src"), srcset: foto.srcset, alt: foto.alt };
  const fichas = cursos.map(curso => ({
    titulo: curso.querySelector("h3").textContent.trim(),
    url: curso.querySelector(".jl-curso__enlace").getAttribute("href"),
    imagen: curso.querySelector(".jl-curso__foto"),
    resumen: curso.dataset.resumen
  }));
  const primero = fichas.findIndex(curso => curso.url === ficha.getAttribute("href"));
  let actual = Math.max(primero, 0);

  function mostrar(indice) {
    actual = (indice + fichas.length) % fichas.length;
    const curso = fichas[actual];
    // El visor conserva su propio sizes aunque comparta los archivos con el catálogo.
    const imagen = actual === primero ? inicial : curso.imagen;
    foto.srcset = imagen.srcset;
    foto.src = imagen.src;
    foto.alt = imagen.alt;
    ficha.href = curso.url;
    ficha.setAttribute("aria-label", "Ver curso de " + curso.titulo);
    ficha.querySelector("span").textContent = curso.titulo;
    resumen.textContent = curso.resumen;
    contador.textContent = (actual + 1) + " / " + fichas.length;
  }

  controles.querySelectorAll("button[data-paso]").forEach(boton => {
    boton.addEventListener("click", () => mostrar(actual + Number(boton.dataset.paso)));
  });
  mostrar(actual);
  controles.hidden = false;
})();
