#!/usr/bin/env python3
"""One-off: writes demos/secret-strip/index.html, the secret strip prototype, from app.html.src and sgstrip.js beside this file.
The prototype runs in an iframe (srcdoc), so its styles stay apart from the newsroom's. Run from the repo root:
    python3 admin/notes/2026-12-20__secret-strip/build_demo.py
"""
import html, shutil, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "admin/build"))
from page import newsroom_page, write  # noqa: E402
HERE = Path(__file__).parent
REL = "demos/secret-strip/index.html"
app = (HERE / "app.html.src").read_text(encoding="utf-8").replace("/*__SGSTRIP__*/", (HERE / "sgstrip.js").read_text(encoding="utf-8"))
doc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' + app.replace("</style>", "</style></head><body>", 1) + "</body></html>"
body = f"""<div class="note"><b>A prototype, beta.</b> Everything runs in your browser: the demo key is made on the page, sealed with AES-256-GCM, drawn as an image, and read back. Nothing is uploaded. Do not paste a real secret into a prototype. The article it belongs to is <a href="../../articles/a-qr-code-for-copy-and-paste.html">a QR code for copy and paste</a>. The code is in <a href="https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-20__secret-strip">the newsroom repository</a>.</div>
<iframe id="ss-app" title="Secret strip prototype" allow="clipboard-write; clipboard-read" srcdoc="{html.escape(doc, quote=True)}" style="width:100%;height:1500px;border:1px solid #dcd7cb;border-radius:8px;background:#fff"></iframe>
<script>
(function () {{
  var f = document.getElementById('ss-app');
  function fit() {{ try {{ f.style.height = (f.contentDocument.documentElement.scrollHeight + 4) + 'px'; }} catch (e) {{}} }}
  f.addEventListener('load', function () {{ fit(); new ResizeObserver(fit).observe(f.contentDocument.documentElement); }});
}}());
</script>
"""
agent = ("This page is a static prototype, inside an iframe, of image codes meant to be copied and pasted rather than scanned. "
         "It makes a demo key in the browser, seals it with AES-256-GCM under a fresh random key, and draws the ciphertext as one of five styles "
         "(ribbon, noise, art, skyline, tower). A paste box reads an image back and, given the key, opens it. There is no back end and nothing is uploaded.")
page = newsroom_page(REL, "Secret strip prototype",
                     "A prototype of image codes for copy and paste: a secret sealed in the browser and drawn as a ribbon, noise, a picture or a skyline, then read back.",
                     body, eyebrow="A prototype", lead="A QR code for chat windows, not cameras: seal a secret, draw it as a branded strip, paste it on the other side, read it back.",
                     agent=agent, wide=True)
changed = write(REL, page)
print(f"secret strip: {REL} {'written' if changed else 'unchanged'}")
