"""Serve both prototype consoles from one local browser origin."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PrototypeServer(ThreadingHTTPServer):
    request_queue_size = 64


if __name__ == "__main__":
    directory = Path(__file__).resolve().parent
    handler = partial(SimpleHTTPRequestHandler, directory=str(directory))
    with PrototypeServer(("127.0.0.1", 8111), handler) as server:
        print("Admarq v1.1 · http://127.0.0.1:8111/", flush=True)
        server.serve_forever()
