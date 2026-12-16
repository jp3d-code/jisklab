"""Replica la navegación y las sedes de la portada y versiona los CSS, JS y vídeos."""
from hashlib import sha256
from html import escape
from pathlib import Path
from textwrap import dedent, indent
import re

SITIO = Path(__file__).resolve().parents[1] / "sitio"
CABECERA = re.compile(r'<header class="jl-cabecera"\s*>.*?</header>', re.DOTALL)
PIE = re.compile(r'<footer class="jl-pie"\s*>.*?</footer>', re.DOTALL)
SEDES = re.compile(r'^([ ]*)<div class="jl-sedes">.*?^\1</div>', re.MULTILINE | re.DOTALL)
RECURSO = re.compile(r'((?:src|href)=")(assets/(?:css|js|video)/[\w.-]+\.(?:css|js|mp4))(?:\?v=[\w.-]+)?(")')
NAV_JS = '<script src="assets/js/navegacion.js" defer></script>'


def versionar(recurso):
    inicio, nombre, fin = recurso.groups()
    ruta = SITIO / nombre
    datos = ruta.read_bytes() if ruta.suffix == ".mp4" else ruta.read_text(encoding="utf-8").encode("utf-8")
    version = sha256(datos).hexdigest()[:10]
    return f"{inicio}{nombre}?v={version}{fin}"


def actualizar():
    portada = (SITIO / "index.html").read_text(encoding="utf-8")
    cabecera = CABECERA.search(portada).group().replace(' aria-current="page"', '')
    pie = PIE.search(portada).group()
    sedes = dedent(SEDES.search(portada).group())
    for pagina in sorted(SITIO.glob("*.html")):
        original = pagina.read_text(encoding="utf-8")
        enlace = f'href="{escape(pagina.name)}"'
        nav = cabecera.replace(enlace, enlace + ' aria-current="page"')
        contenido, n_cabecera = CABECERA.subn(lambda _: nav, original, count=1)
        contenido, n_pie = PIE.subn(lambda _: pie, contenido, count=1)
        if (n_cabecera, n_pie) != (1, 1):
            raise ValueError(f"Falta la cabecera o el pie en {pagina.name}")
        if pagina.name == "contacto.html":
            contenido, n_sedes = SEDES.subn(lambda m: indent(sedes, m[1]), contenido)
            if n_sedes != 1:
                raise ValueError("Se esperaba un bloque de sedes en Contacto")
        if 'src="assets/js/navegacion.js' not in contenido:
            contenido = contenido.replace("</body>", NAV_JS + "\n</body>")
        versionado = RECURSO.sub(versionar, contenido)
        if versionado == original:
            continue
        with pagina.open("w", encoding="utf-8", newline="\n") as salida:
            salida.write(versionado)


if __name__ == "__main__":
    actualizar()
