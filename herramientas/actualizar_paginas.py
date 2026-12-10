"""Replica la navegación de la portada y actualiza las versiones de CSS y JS."""
from hashlib import sha256
from html import escape
from pathlib import Path
import re

SITIO = Path(__file__).resolve().parents[1] / "sitio"
CABECERA = re.compile(r'<header class="jl-cabecera"\s*>.*?</header>', re.DOTALL)
PIE = re.compile(r'<footer class="jl-pie"\s*>.*?</footer>', re.DOTALL)
RECURSO = re.compile(r'((?:src|href)=")(assets/(?:css|js)/[\w.-]+\.(?:css|js))(?:\?v=[\w.-]+)?(")')
NAV_JS = '<script src="assets/js/navegacion.js" defer></script>'


def versionar(recurso):
    inicio, nombre, fin = recurso.groups()
    version = sha256((SITIO / nombre).read_text(encoding="utf-8").encode("utf-8")).hexdigest()[:10]
    return f"{inicio}{nombre}?v={version}{fin}"


def actualizar():
    portada = (SITIO / "index.html").read_text(encoding="utf-8")
    cabecera = CABECERA.search(portada).group().replace(' aria-current="page"', '')
    pie = PIE.search(portada).group()
    for pagina in sorted(SITIO.glob("*.html")):
        original = pagina.read_text(encoding="utf-8")
        enlace = f'href="{escape(pagina.name)}"'
        nav = cabecera.replace(enlace, enlace + ' aria-current="page"')
        contenido, n_cabecera = CABECERA.subn(lambda _: nav, original, count=1)
        contenido, n_pie = PIE.subn(lambda _: pie, contenido, count=1)
        if (n_cabecera, n_pie) != (1, 1):
            raise ValueError(f"Falta la cabecera o el pie en {pagina.name}")
        if 'src="assets/js/navegacion.js' not in contenido:
            contenido = contenido.replace("</body>", NAV_JS + "\n</body>")
        versionado = RECURSO.sub(versionar, contenido)
        if versionado == original:
            continue
        with pagina.open("w", encoding="utf-8", newline="\n") as salida:
            salida.write(versionado)


if __name__ == "__main__":
    actualizar()
