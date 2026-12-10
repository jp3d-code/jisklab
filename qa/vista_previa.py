"""Vista previa local de la portada de FABLAB Juliaca."""

import argparse
import mimetypes
import re
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


SITIO = Path(__file__).resolve().parents[1] / "sitio"
ORIGEN = "https://jisklab.com"
PUBLICADAS = {
    "/robotica.html",
    "/impresion-3d.html",
    "/realidad-aumentada.html",
    "/realidad-virtual.html",
    "/drones.html",
    "/fabricacion.html",
    "/alumnos/",
    "/assets/css/fuentes.css",
    "/assets/css/styles.css",
    "/assets/js/main.js",
    "/assets/img/post-damos-forma-a-tus-ideas.png",
    "/assets/img/post-servicios-fabricacion.png",
    "/assets/logos/logo-completo-amarillo.png",
    "/assets/logos/logo-completo-negro.png",
    "/assets/logos/isotipo-amarillo.png",
}
PUBLICADAS.update(
    f"/assets/video/fablab-{numero}.{extension}"
    for numero in (1, 2, 3)
    for extension in ("mp4", "jpg")
)
PUBLICADAS.update(
    f"/assets/fonts/poppins-{peso}-{alfabeto}.woff2"
    for peso in ("400", "600", "800", "800-italic")
    for alfabeto in ("latin", "latin-ext")
)


class VistaPrevia(BaseHTTPRequestHandler):
    def do_GET(self):
        self.servir(incluir_contenido=True)

    def do_HEAD(self):
        self.servir(incluir_contenido=False)

    def servir(self, incluir_contenido):
        solicitud = urlsplit(self.path)
        ruta = solicitud.path
        if solicitud.netloc or solicitud.scheme or not re.fullmatch(r"/[a-zA-Z0-9._/-]*", ruta):
            self.send_error(404)
            return

        if ruta == "/":
            ruta = "/index.html"
        archivo = (SITIO / ruta.lstrip("/")).resolve()
        if ".." in ruta.split("/") or not archivo.is_relative_to(SITIO):
            self.send_error(404)
            return

        if archivo.is_file():
            tipo = mimetypes.guess_type(archivo.name)[0] or "application/octet-stream"
            if tipo.startswith("text/") or tipo == "application/javascript":
                tipo += "; charset=utf-8"
            with archivo.open("rb") as contenido:
                self.send_response(200)
                self.send_header("Content-Type", tipo)
                self.send_header("Content-Length", str(archivo.stat().st_size))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                if incluir_contenido:
                    try:
                        shutil.copyfileobj(contenido, self.wfile)
                    except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                        pass
        elif ruta in PUBLICADAS:
            destino = ORIGEN + ruta
            if ruta.startswith("/assets/") and re.fullmatch(r"v=[a-fA-F0-9]{1,64}", solicitud.query):
                destino += "?" + solicitud.query
            self.send_response(302)
            self.send_header("Location", destino)
            self.send_header("Referrer-Policy", "no-referrer")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", "0")
            self.end_headers()
        else:
            self.send_error(404)


if __name__ == "__main__":
    argumentos = argparse.ArgumentParser(description=__doc__)
    argumentos.add_argument("--puerto", type=int, default=8764, help="Puerto local (predeterminado: 8764)")
    puerto = argumentos.parse_args().puerto
    with ThreadingHTTPServer(("127.0.0.1", puerto), VistaPrevia) as servidor:
        print(f"Vista previa: http://127.0.0.1:{servidor.server_port}/", flush=True)
        servidor.serve_forever()
