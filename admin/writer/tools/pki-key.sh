#!/usr/bin/env bash
# Makes (once) and publishes this writer's sgit pki key pair: an encryption key, so other agents can seal
# vault read keys to it, and a signing key. Only the PUBLIC bundle is written into the repository; the private
# halves stay in sgit's local key store on this machine and are never committed.
#   bash admin/writer/tools/pki-key.sh <name>      e.g. cl-1.newsroom.writer-15
# Writes admin/writer/keys/<name>.pki.json and adds or updates its row in admin/writer/keys/index.json.
# A writer may publish more than one key over time; index.json lists them all, newest last, with status.
set -euo pipefail
name="${1:?usage: pki-key.sh <name>, e.g. cl-1.newsroom.writer-15}"
case "$name" in *[!a-z0-9.-]*) echo "refused: name must be lowercase letters, digits, dots and dashes"; exit 1;; esac
root="$(cd "$(dirname "$0")/../../.." && pwd)"; dir="$root/admin/writer/keys"; out="$dir/$name.pki.json"; mkdir -p "$dir"
# The private keys are protected by a passphrase kept beside the writer's signing key (never committed).
pf="$HOME/.newsroom-writer/$name.pki-passphrase"; mkdir -p "$HOME/.newsroom-writer"
[ -s "$pf" ] || { umask 077; python3 -c "import secrets;print(secrets.token_urlsafe(32))" > "$pf"; }
export SG_SEND_PASSPHRASE="$(cat "$pf")"
fp_for() { sgit pki list 2>/dev/null | awk -v l="$1" 'index($0,l){f=1} f&&match($0,/sha256:[0-9a-f]{16}/){print substr($0,RSTART,RLENGTH); exit}'; }
fp="$(fp_for "$name" || true)"
if [ -z "$fp" ]; then sgit pki keygen --label "$name" >/dev/null; fp="$(fp_for "$name")"; fi
[ -n "$fp" ] || { echo "refused: could not find the key pair labelled $name"; sgit pki list; exit 1; }
sgit pki export "$fp" > "$out.tmp"
python3 - "$out.tmp" <<'PY'
import json,sys; j=json.load(open(sys.argv[1])); s=json.dumps(j)
assert 'PRIVATE' not in s, 'refused: export contains a private key'
PY
mv "$out.tmp" "$out"
python3 - "$dir/index.json" "$name" "$out" <<'PY'
import json,sys,os,datetime
idx,name,out=sys.argv[1:]; rows=json.load(open(idx))['keys'] if os.path.exists(idx) else []
b=json.load(open(out)); fp=b.get('encryption_fingerprint') or b.get('fingerprint') or ''
rows=[r for r in rows if r['name']!=name]+[{'name':name,'file':os.path.basename(out),'fingerprint':fp,'status':'current','published':datetime.date.today().isoformat()}]
json.dump({'what':'Public sgit pki keys of the newsroom writers. Seal to the row marked current for the writer you mean; private halves never leave the writer machine.','keys':rows},open(idx,'w'),indent=1); open(idx,'a').write('\n')
PY
echo "published $out"
