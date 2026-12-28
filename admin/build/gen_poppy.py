#!/usr/bin/env python3
"""/.well-known/poppy.json: this site in the Personal Agent Protocol (Poppy) 1.0, from the tree.

    python3 admin/build/gen_poppy.py

Poppy (personalagentprotocol.org, version 1.0, Apache 2.0) lets a person's agent discover a company from one file at
/.well-known/poppy.json. At the editor's word on 19 December 2026 (admin/notes/2026-12-19__poppy-and-mizal), this site
publishes one, and keeps it with the build rather than by hand: release_stamp.py runs this after every stamp, and
test_poppy.mjs fails when the file on disk is not what this writes or breaks the rules below.

What it says, and why it says no more:
  - protocol_version "1.0" and organization {name, domain}: required (spec 3.1). domain is CNAME, the host that serves
    the file, as the spec requires.
  - no auth: this site has no sign-in and no OAuth issuer. The spec reads an absent auth as "no issuer", valid only
    when the company offers no sign-in, which is the case (3.1, 3.2). auth.disabled is for a company that HAS an
    issuer, so it is not used.
  - web {}: at least one of agent, apis or web is required. This site is a website; with no browser_session_endpoint,
    agents read it as ordinary signed-out visitors (section 6), which is how everyone reads it.
  - no apis: Poppy 1.0 defines two API types, openapi and mcp, and this site serves neither. llms.txt, llms-full.txt
    and the search index are files, not APIs; listing them under a made-up type would be read as noise at best.
Every URL in the file is https and on this host. Output is deterministic: sorted keys, two-space indent, newline.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HOST = (ROOT / "CNAME").read_text().strip()
OUT = ROOT / ".well-known" / "poppy.json"


def document():
    return {
        "protocol_version": "1.0",
        "organization": {"name": "The SGit Newsroom", "domain": HOST},
        "web": {},
    }


def render():
    return json.dumps(document(), indent=2, sort_keys=True, ensure_ascii=False) + "\n"


def main():
    OUT.parent.mkdir(exist_ok=True)
    text = render()
    if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
        OUT.write_text(text, encoding="utf-8")
        print(f"gen_poppy: wrote {OUT.relative_to(ROOT)}")
    else:
        print(f"gen_poppy: {OUT.relative_to(ROOT)} unchanged")


if __name__ == "__main__":
    main()
