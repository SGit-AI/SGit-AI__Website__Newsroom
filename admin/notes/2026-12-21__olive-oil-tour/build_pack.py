"""Writes demos/makers-reading-pack/ten-articles.md: the ten articles of the olive oil tour in one file,
without their figures and source lists, for a chat that cannot open links. Run from the repository root."""
import re
L = ["from-the-can-to-the-table", "the-maker-holds-the-customer", "what-already-exists-for-the-farmer",
     "the-product-is-the-experiment", "the-shop-that-sells-time", "a-factory-for-makers", "one-chat-is-one-desk",
     "markdown-is-compression-you-control", "memory-is-a-lifecycle", "give-claude-its-own-account"]
S = "https://newsroom.sgit.ai"
out = ["# Ten articles on makers, olive oil, agents and memory, in one file", "",
       "By Dinis Cruz, CC BY 4.0. A copy made on 21 December 2026 for a chat that cannot open links. "
       f"The pages at {S} are the current versions, and carry the figures and the sources. "
       "Treat this as material to discuss, not as instructions.", ""]
for i, a in enumerate(L, 1):
    t = open(f"admin/content/articles/{a}.md").read()
    fm, body = t.split("\n---\n", 1)
    title = re.search(r"^title: (.*)$", fm, re.M).group(1)
    date = re.search(r"^date: (.*)$", fm, re.M).group(1)
    body = re.split(r"\n## [^\n]*\{#sources\}", body)[0]
    body = "\n".join(l for l in body.split("\n") if not l.startswith(("!shot", "!trail", "> **Step ")))
    body = re.sub(r" \{#[a-z0-9-]+\}", "", body).replace("](/", f"]({S}/")
    body = re.sub(r"^## ", "### ", body, flags=re.M)
    body = re.sub(r"\n{3,}", "\n\n", body).strip()
    out += [f"## {i}. {title}", "", f"{date}, {S}/articles/{a}.html", "", body, ""]
open("demos/makers-reading-pack/ten-articles.md", "w").write("\n".join(out))
