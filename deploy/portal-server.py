import http.server, socketserver

ROOT = "/volume1/web/portal"
EXTRA = {
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".flac": "audio/flac",
    ".woff2": "font/woff2",
    ".mjs": "text/javascript",
    ".svg": "image/svg+xml",
}


class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, **EXTRA}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass


socketserver.ThreadingTCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("0.0.0.0", 8091), H) as httpd:
    httpd.serve_forever()