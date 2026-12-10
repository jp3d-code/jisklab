const hero = document.querySelector(".jl-portada__video video");
const play = document.querySelector(".jl-portada__play");
if (hero && play) {
  hero.controls = false;
  play.addEventListener("click", () => {
    hero.controls = true;
    hero.focus();
    hero.play().catch(() => { hero.controls = true; });
  });
}

const dialog = document.querySelector(".jl-dialogo");
if (dialog && typeof dialog.showModal === "function") {
  const player = dialog.querySelector("video");
  const title = dialog.querySelector("h2");
  document.querySelectorAll("a[data-video]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      hero?.pause();
      title.textContent = link.querySelector(".jl-medio__titulo").textContent;
      player.setAttribute("aria-label", title.textContent);
      player.src = link.href;
      dialog.showModal();
      player.play().catch(() => { player.controls = true; });
    });
  });
  dialog.addEventListener("close", () => {
    player.pause();
    player.removeAttribute("src");
    player.load();
  });
}
