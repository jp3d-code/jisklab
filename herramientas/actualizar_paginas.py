"""Replica la navegación y las sedes de la portada y versiona los CSS, JS y vídeos."""
from decimal import Decimal, ROUND_HALF_UP
from hashlib import sha256
from html import escape, unescape
import json
from pathlib import Path
from textwrap import dedent, indent
import re

SITIO = Path(__file__).resolve().parents[1] / "sitio"
CABECERA = re.compile(r'<header class="jl-cabecera"\s*>.*?</header>', re.DOTALL)
CAMPANA = re.compile(r'<aside class="jl-campana".*?</aside>', re.DOTALL)
PRECIO = re.compile(r'(<span class="jl-regular">(S/|US\$) (\d+(?:\.\d+)?)</span> <span class="jl-oferta">)[^<]+')
PIE = re.compile(r'<footer class="jl-pie"\s*>.*?</footer>', re.DOTALL)
SEDES = re.compile(r'^([ ]*)<div class="jl-sedes">.*?^\1</div>', re.MULTILINE | re.DOTALL)
RECURSO = re.compile(r'((?:src|href)=")(assets/(?:css|js|video)/[\w.-]+\.(?:css|js|mp4))(?:\?v=[\w.-]+)?(")')
NAV_JS = '<script src="assets/js/navegacion.js" defer></script>'
CHAT = ('  <link rel="stylesheet" href="assets/css/chat-jl.css">',
        '<script src="assets/js/cursos-jl.js" defer></script>',
        '<script src="assets/js/chat-jl.js" defer></script>')


def preparar_chat(portada):
    """El chat usa las mismas tarifas, edades y temarios que las fichas públicas."""
    cursos = {}
    tarjetas = re.findall(r'<article class="jl-curso" .*?</article>', portada, re.S)
    if not tarjetas:
        raise ValueError("Faltan los cursos para el chat")
    for tarjeta in tarjetas:
        def dato(patron):
            texto = re.search(patron, tarjeta, re.S)
            if not texto:
                raise ValueError(f"Falta {patron} en una tarjeta")
            return unescape(texto[1].strip())

        pagina = dato(r'class="jl-curso__enlace" href="([\w-]+)\.html"')
        ficha = (SITIO / (pagina + ".html")).read_text(encoding="utf-8")
        programa = ficha.split('id="temas">', 1)[1].split('</section>', 1)[0]
        cursos[pagina] = dict(
            nombre=dato(r'<h3 [^>]+>([^<]+)</h3>'),
            area=dato(r'data-area="(\w+)"'),
            modalidad=dato(r'class="jl-curso__modalidad">([^<]+)'),
            publico=dato(r'<dd>([^<]+)</dd>'),
            duracion=dato(r'<dt>Duración</dt><dd>([^<]+)') + ' · ' + dato(r'class="jl-curso__frecuencia">([^<]+)'),
            precio=dato(r'class="jl-regular">([^<]+)'),
            oferta=dato(r'class="jl-oferta">([^<]+)'),
            proyecto=dato(r'<h3 [^>]+>[^<]+</h3>\s*<p>([^<]+)'),
            temas=[unescape(t) for t in re.findall(r'<summary>([^<]+)</summary>', programa)],
        )
    # Los kits tienen precios propios, independientes de la preventa de cursos.
    kits = []
    for kit in re.findall(r'<article class="jl-kit" .*?</article>', portada, re.S):
        nombre = re.search(r'<h3 [^>]+>([^<]+)</h3>', kit)
        precio = re.search(r'class="jl-kit__precio">(S/ [\d.]+)</strong>', kit)
        if not nombre or not precio:
            raise ValueError("Revisa el nombre y precio de cada kit")
        kits.append(dict(nombre=unescape(nombre[1]), precio=precio[1]))
    if not kits:
        raise ValueError("Falta el catálogo de kits")
    datos = json.dumps(cursos, ensure_ascii=False, indent=2)
    modelos = json.dumps(kits, ensure_ascii=False, indent=2)
    ruta = SITIO / "assets/js/cursos-jl.js"
    ruta.write_bytes(("// Generado por herramientas/actualizar_paginas.py\n"
                      f"const cursosJisklab = {datos};\nconst kitsJisklab = {modelos};\n").encode())


def versionar(recurso):
    inicio, nombre, fin = recurso.groups()
    ruta = SITIO / nombre
    datos = ruta.read_bytes() if ruta.suffix == ".mp4" else ruta.read_text(encoding="utf-8").encode("utf-8")
    version = sha256(datos).hexdigest()[:10]
    return f"{inicio}{nombre}?v={version}{fin}"


def precios(texto, descuento):
    """Deriva el precio promocional del regular para cada ficha y tarjeta."""
    def calcular(coincidencia):
        inicio, moneda, precio = coincidencia.groups()
        importe = (Decimal(precio) * (100 - descuento) / 100).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        valor = str(importe).removesuffix(".00")
        return f"{inicio}{moneda} {valor}"

    texto, numero = PRECIO.subn(calcular, texto)
    if numero != texto.count('class="jl-oferta"'):
        raise ValueError("Hay una oferta sin tarifa regular reconocible")
    return re.sub(r'Preventa −\d+ %', f'Preventa −{descuento} %', texto)


def actualizar():
    portada = (SITIO / "index.html").read_text(encoding="utf-8")
    campana = CAMPANA.search(portada).group()
    descuento = int(re.search(r"<b>(\d+) %</b>", campana)[1])
    if not 0 < descuento < 100:
        raise ValueError("Descuento de preventa inválido")
    campana = re.sub(r'preventa%20del%20\d+%20%25', f'preventa%20del%20{descuento}%20%25', campana)
    preparar_chat(precios(portada, descuento))
    cabecera = CABECERA.search(portada).group().replace(' aria-current="page"', '')
    pie = PIE.search(portada).group()
    sedes = dedent(SEDES.search(portada).group())
    for pagina in sorted(SITIO.glob("*.html")):
        original = pagina.read_text(encoding="utf-8")
        enlace = f'href="{escape(pagina.name)}"'
        inicio, resto = cabecera.split('<nav ', 1)
        nav = inicio + '<nav ' + resto.replace(enlace, enlace + ' aria-current="page"')
        contenido, n_cabecera = CABECERA.subn(lambda _: nav, original, count=1)
        if CAMPANA.search(contenido):
            contenido = CAMPANA.sub(lambda _: campana, contenido, count=1)
        else:
            contenido = contenido.replace("</header>", "</header>\n" + campana, 1)
        contenido = precios(contenido, descuento)
        contenido, n_pie = PIE.subn(lambda _: pie, contenido, count=1)
        if (n_cabecera, n_pie) != (1, 1):
            raise ValueError(f"Falta la cabecera o el pie en {pagina.name}")
        if pagina.name == "contacto.html":
            contenido, n_sedes = SEDES.subn(lambda m: indent(sedes, m[1]), contenido)
            if n_sedes != 1:
                raise ValueError("Se esperaba un bloque de sedes en Contacto")
        if 'src="assets/js/navegacion.js' not in contenido:
            contenido = contenido.replace("</body>", NAV_JS + "\n</body>")
        for recurso in CHAT:
            ruta = recurso.split('"assets/', 1)[1].split('"')[0]
            if '"assets/' + ruta not in contenido:
                cierre = '</head>' if ruta.endswith('.css') else '</body>'
                contenido = contenido.replace(cierre, recurso + '\n' + cierre)
        versionado = RECURSO.sub(versionar, contenido)
        if versionado == original:
            continue
        with pagina.open("w", encoding="utf-8", newline="\n") as salida:
            salida.write(versionado)


if __name__ == "__main__":
    actualizar()
