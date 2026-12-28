#!/usr/bin/env bash
# Build, validate and test a release locally, before committing. Run from anywhere; takes 25 to 40 minutes.
# Needs: WRITER_SITE (a read-only clone of SGit-AI/SGit-AI__Website), WRITER_NODE (a node_modules with sharp,
# playwright and jsqr), WRITER_TMP (scratch space, a few GB). Prints "fails=0" when everything passed.
set -e
: "${WRITER_SITE:?set WRITER_SITE to a read-only clone of SGit-AI/SGit-AI__Website}"
: "${WRITER_NODE:?set WRITER_NODE to a node_modules folder with sharp, playwright and jsqr}"
: "${WRITER_TMP:?set WRITER_TMP to a scratch folder}"
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
export TMPDIR="$WRITER_TMP" PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/opt/pw-browsers}"
rm -rf "$WRITER_TMP"/newsroom-publish-*
# Versions pages are built from git history: the sgit.ai clone's for imported articles, this repo's for its own. A
# shallow clone (fresh containers clone with --depth) drops old versions and validate.js then fails on broken links,
# after the build has rewritten thousands of generated files (13 December 2026). Fetch the history first; fetch only.
for repo in . "$WRITER_SITE"; do
  if [ "$(git -C "$repo" rev-parse --is-shallow-repository)" = true ]; then
    echo "release: $repo is a shallow clone; fetching its full history (read-only, a few minutes)"
    git -C "$repo" fetch -q --unshallow || { echo "release: could not unshallow $repo; stopping before the build"; exit 1; }
  fi
done
trap 'rc=$?; [ $rc -ne 0 ] && echo "release: stopped (exit $rc). The generated files may be half-rewritten. Your own work is under admin/; to put the rest back: git stash push -- admin/ && git checkout -- . && git clean -fdq -e admin/ && git stash pop"' EXIT
python3 admin/build/publish.py --from "$WRITER_SITE" --node-modules "$WRITER_NODE"
for n in publication find front article_archive desks sections publishers briefs deps ids hubs agents personas lists passkey_lab wire api_map archive engineering mesa_ranch_vault northstar_twin thistlewood_twin pellbridge_agents no_server_studio research_vault sgit_ruflo_video video_catalogue drafts page_fixes reviews series article_nav summaries gen_sitemap search_index chrome gen_sitemap gen_llms_full; do
  if [ -f admin/build/$n.py ]; then python3 admin/build/$n.py; else python3 admin/build/build_$n.py; fi
done
node admin/build/validate.js
trap 'rm -f node_modules' EXIT INT TERM HUP
ln -sfn "$WRITER_NODE" node_modules
fails=0
LEAVE_OUT="${LEAVE_OUT-test_wire.mjs}" bash admin/build/run_tests.sh 4 "$WRITER_TMP/testlogs" > "$WRITER_TMP/tests.out" 2>&1 || { grep '^FAIL' "$WRITER_TMP/tests.out"; fails=1; }
tail -1 "$WRITER_TMP/tests.out"
echo fails=$fails
