# check.py: checks a picture parcel with Python and the cryptography package. Copyright 2026 Dinis Cruz. Apache 2.0. An experiment.
import base64, hashlib, json, sys, zipfile
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec, utils
raw = open(sys.argv[1], 'rb').read(); z = zipfile.ZipFile(sys.argv[1]); names = z.namelist(); assert len(names) == len(set(names)), 'two files with one name'
sha = lambda b: hashlib.sha256(b).hexdigest(); num = lambda s: int.from_bytes(base64.urlsafe_b64decode(s + '=' * (-len(s) % 4)), 'big')
previous, n, known = None, 1, {'README.txt'}
while f'parcel/{n}.json' in names:
    b = z.read(f'parcel/{n}.json'); s = json.loads(b); sig = base64.b64decode(z.read(f'parcel/{n}.sig')); k = s['key']; known |= {f'parcel/{n}.json', f'parcel/{n}.sig'}
    ec.EllipticCurvePublicNumbers(num(k['x']), num(k['y']), ec.SECP256R1()).public_key().verify(utils.encode_dss_signature(int.from_bytes(sig[:32], 'big'), int.from_bytes(sig[32:], 'big')), b, ec.ECDSA(hashes.SHA256()))
    assert s['previous'] == previous and s['step'] == n, f'step {n} does not follow'; previous = sha(b)
    if n == 1:
        for f in s['files']: assert sha(z.read('files/' + f['name'])) == f['sha256'], f['name'] + ' is changed'; known.add('files/' + f['name'])
        if s['cover']: assert sha(z.read('parcel/cover.jpg')) == s['cover'], 'the cover is changed'; known.add('parcel/cover.jpg')
    print(n, s['kind'], 'by', s['by'] or 'no name', 'key', sha(f"{k['x']}.{k['y']}".encode())[:20]); n += 1
assert n > 1, 'no parcel here'; assert set(names) == known, f'nobody signed {set(names) - known}'
assert sha(raw[:min(i.header_offset for i in z.infolist())]) == s['picture'], 'the picture is not the label that was signed'
print('Everything is as it was signed.')
