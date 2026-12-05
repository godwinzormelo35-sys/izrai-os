import json, sqlite3, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

DB = "izrai_cloud.db"
def init_db():
    with sqlite3.connect(DB) as c:
        c.execute("""CREATE TABLE IF NOT EXISTS posts(
            id INTEGER PRIMARY KEY, u TEXT, b TEXT, m TEXT, t TEXT,
            e INTEGER, tip INTEGER, img TEXT, priv INTEGER DEFAULT 0)""")

class IZRAiCloud(SimpleHTTPRequestHandler):
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(200); self._cors(); self.end_headers()

    def do_GET(self):
        if self.path == "/api/sync":
            with sqlite3.connect(DB) as c:
                rows = c.execute("SELECT id,u,b,m,t,e,tip,img FROM posts WHERE priv=0 ORDER BY id DESC LIMIT 150").fetchall()
                posts = [{"id":r[0],"u":r[1],"b":r[2],"m":r[3],"t":r[4],"e":r[5],"tip":r[6],"img":r[7],"s":True,"ed":False} for r in rows]
            body = json.dumps({"ok": True, "posts": posts}).encode()
            self.send_response(200); self._cors(); self.send_header("Content-Type", "application/json"); self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        if n > 200000:
            self.send_response(413); self._cors(); self.end_headers(); return
        data = json.loads(self.rfile.read(n) or b"{}")
        if self.path == "/api/drain":
            with sqlite3.connect(DB) as c:
                for p in data.get("posts", []):
                    c.execute("""INSERT OR REPLACE INTO posts(id,u,b,m,t,e,tip,img,priv)
                        VALUES(?,?,?,?,?,?,?,?,?)""",
                        (p["id"], p["u"], p["b"], p["m"], p["t"], p.get("e",1), p.get("tip",0), p.get("img"), 1 if p.get("priv") else 0))
            body = json.dumps({"ok": True}).encode()
            self.send_response(200); self._cors(); self.send_header("Content-Type", "application/json"); self.end_headers()
            self.wfile.write(body)

if __name__ == "__main__":
    init_db()
    port = int(os.environ.get("PORT", 8888))
    print(f"⚡ IZRAi Cloud Sphere V1 Live on Port {port}")
    ThreadingHTTPServer(("0.0.0.0", port), IZRAiCloud).serve_forever()
