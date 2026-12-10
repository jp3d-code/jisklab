"""Vista previa local del sitio de FABLAB Juliaca."""

import argparse
import mimetypes
import re
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


SITIO = Path(__file__).resolve().parents[1] / "sitio"
ORIGEN = "https://jisklab.com"
PORTAL = {"/alumnos/", "/alumnos/login.php"}


class ServidorLocal(ThreadingHTTPServer):
    request_queue_size = 64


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
        elif ruta in PORTAL:
            destino = ORIGEN + ruta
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
    with ServidorLocal(("127.0.0.1", puerto), VistaPrevia) as servidor:
        print(f"Vista previa: http://127.0.0.1:{servidor.server_port}/", flush=True)
        servidor.serve_forever()
