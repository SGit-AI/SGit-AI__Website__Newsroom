#!/usr/bin/env python3
"""One-off: writes demos/olive-oil-shop/index.html, the olive oil shop prototype, from shop/app.html.src beside this file.
The prototype runs in an iframe (srcdoc), so its styles stay apart from the newsroom's. Run from the repo root:
    python3 admin/notes/2026-12-20__olive-oil/build_shop.py
"""
import html, re, shutil, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "admin/build"))
from page import newsroom_page, write  # noqa: E402
HERE = Path(__file__).parent
REL = "demos/olive-oil-shop/index.html"
app = (HERE / "shop/app.html.src").read_text(encoding="utf-8")
app = re.sub(r'<title>.*?</title>\s*|<meta name="claude:[^>]*>\s*', "", app)
doc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}</style>' + app.replace("</style>", "</style></head><body>", 1) + "</body></html>"
body = f"""<div class="note"><b>A prototype, beta.</b> Nothing is sold here and no payment is taken. The farm name is a working name; the prices, shipping and card fees are illustrative, from public price lists read on 20 December 2026. The article it belongs to is <a href="../../articles/from-the-can-to-the-table.html">from the can to the table</a>.</div>
<iframe id="oo-shop" title="Olive oil shop prototype" srcdoc="{html.escape(doc, quote=True)}" style="width:100%;height:2300px;border:1px solid #dcd7cb;border-radius:8px;background:#fbf7ee"></iframe>
<script>
(function () {{
  var f = document.getElementById('oo-shop');
  function fit() {{ try {{ f.style.height = (f.contentDocument.documentElement.scrollHeight + 4) + 'px'; }} catch (e) {{}} }}
  f.addEventListener('load', function () {{ fit(); new ResizeObserver(fit).observe(f.contentDocument.documentElement); }});
}}());
</script>
"""
agent = ("This page is a static prototype of a direct-to-consumer shop for a small farm's olive oil, inside an iframe. "
         "It has no back end: the basket, shipping by country and the cost split are computed in the browser from fixed, "
         "illustrative numbers. The Stripe button is disabled; there is nothing to buy or call.")
page = newsroom_page(REL, "Olive oil shop prototype",
                     "A prototype shop for a small farm's olive oil from the interior of Portugal: basket, shipping by country and where each euro goes. Nothing is sold.",
                     body, eyebrow="A prototype", lead="A shop for one farm's olive oil, as the agent team would run it: the story, the basket, shipping by country, and where each euro goes.",
                     agent=agent, wide=True)
shutil.copy(HERE / "shop/hero.webp", ROOT / "demos/olive-oil-shop/hero.webp") if (ROOT / "demos/olive-oil-shop").exists() else None
changed = write(REL, page)
shutil.copy(HERE / "shop/hero.webp", ROOT / "demos/olive-oil-shop/hero.webp")
print(f"olive oil shop: {REL} {'written' if changed else 'unchanged'}")
