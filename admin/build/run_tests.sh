#!/usr/bin/env bash
# Runs the reader's browser and library tests (admin/build/test_*.mjs) in parallel, and fails if any fails.
#
#   bash admin/build/run_tests.sh [jobs] [log dir]      jobs defaults to 4, the logs to a temporary directory
#
# The tests are independent: each starts its own server on a port the system picks (listen(0)), and each launches
# its own browser, so they can run side by side. Run one at a time they took about six minutes; six at a time,
# under two (v0.13.7). A test that prints SKIP is a failure here, because it means Playwright or Chromium is missing.
#
# Two tests measure timing in the page and are run alone, after the rest: test_themes reads a page's contrast right
# after switching theme, and under load it read a page mid-switch; test_reading measures reading time.
#
# LEAVE_OUT names tests this run leaves out, by file name, separated by spaces (v0.13.48). CI uses it for test_wire,
# which reads the real vault server and runs in a job of its own that reports without stopping a release.
#
# PART picks a part: "parallel" runs all but the two timing tests, "timing" only those two, one after the other;
# unset, both, as before. CI runs the two parts on two runners side by side, so the timing tests still run alone.
set -uo pipefail
cd "$(dirname "$0")/../.."
JOBS="${1:-4}"
LOGS="${2:-$(mktemp -d)}"
mkdir -p "$LOGS"
rm -f "$LOGS"/*.failed
export LOGS
SERIAL="test_themes.mjs test_reading.mjs"
one='
  t="{}"; b=$(basename "$t"); s=$(date +%s)
  if timeout 900 node "$t" > "$LOGS/$b.log" 2>&1 && ! grep -q "^SKIP" "$LOGS/$b.log"; then
    echo "ok   $b ($(( $(date +%s) - s ))s)"
  else
    echo "FAIL $b ($(( $(date +%s) - s ))s), log: $LOGS/$b.log"; : > "$LOGS/$b.failed"; exit 1
  fi'
export one
# The longest first (seconds on CI, 6 December 2026: notes 73, meter 49, lists 42, front 26, inbox 21), so the
# lanes finish together rather than the longest starting last: in name order test_notes started a minute in and
# the parallel part took 95s; longest first it is about 86s. A test not named here keeps its place in name order.
FIRST="test_notes.mjs test_meter.mjs test_lists.mjs test_front.mjs test_inbox.mjs"
PART="${PART:-all}"
case "$PART" in all|parallel|timing) ;; *) echo "PART is all, parallel or timing, not $PART"; exit 2;; esac
rc=0
if [ "$PART" != timing ]; then
  { for b in $FIRST; do [ -f "admin/build/$b" ] && echo "admin/build/$b"; done
    ls admin/build/test_*.mjs | grep -v -F $(for b in $FIRST; do printf -- "-e %s " "$b"; done)
  } | grep -v -F -e test_themes.mjs -e test_reading.mjs $(for b in ${LEAVE_OUT:-}; do printf -- "-e %s " "$b"; done) | xargs -P "$JOBS" -I{} bash -c "$one" || rc=1
fi
if [ "$PART" != parallel ]; then
  for b in $SERIAL; do case " ${LEAVE_OUT:-} " in *" $b "*) continue;; esac; t="admin/build/$b"; [ -f "$t" ] && { bash -c "${one//\{\}/$t}" || rc=1; }; done
fi
# On a failure: for each test that failed (and only those), its failed checks, then the end of its log, which has
# the stack of a test that crashed. In GitHub Actions each failed check is also an annotation on the run's page.
if [ $rc -ne 0 ]; then
  for f in "$LOGS"/*.failed; do
    [ -e "$f" ] || continue
    b=$(basename "$f" .failed); log="$LOGS/$b.log"
    echo "== $b: failed checks"
    grep -E '^(FAIL|SKIP)' "$log" || echo "(none printed: it stopped before its summary, or timed out)"
    echo "== $b: the end of its log"
    tail -15 "$log"
    if [ -n "${GITHUB_ACTIONS:-}" ]; then
      grep -E '^(FAIL|SKIP)' "$log" | head -10 | sed -e 's/%/%25/g' -e "s/^/::error title=$b::/"
      grep -qE '^(FAIL|SKIP)' "$log" || echo "::error title=$b::stopped without a summary: $(tail -1 "$log" | sed 's/%/%25/g')"
    fi
  done
  echo "tests: at least one failed"; exit 1
fi
echo "tests: all passed"
