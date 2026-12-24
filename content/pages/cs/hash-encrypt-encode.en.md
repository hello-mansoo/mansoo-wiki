---
{
  "title": "Hashing, encryption and encoding",
  "summary": "Encoding only changes the format, a hash is a summary nobody can undo, and encryption opens only with the key."
}
---
## Why bother?

Is a password safe if you store it as Base64? To answer "no" without hesitating, you need to tell three tools apart.

"Can this travel over a path that only carries text?", "Has the content changed, is the password right?" and "Can only the key holder read it?" are the jobs of **encoding, hashing and encryption**. Mixing them up causes accidents. Store a password "hidden" in Base64 and anyone can undo it; believe the middle part of a login token is encrypted and you'll put secrets in it.

## Names first

- **Encoding**: writing the same information in another format. There's no key, and anyone can undo it. **Base64** writes bytes using 64 characters (A–Z, a–z, 0–9, +, /) (RFC 4648 §4).
- **Cryptographic hash function**: sums up an input of any length as a fixed-length value (a digest). It can't be undone, and a tiny change in the input changes the value completely. **SHA-256** always gives 32 bytes.
- **HMAC (Hash-based Message Authentication Code)**: a tag made from a secret key and a hash. Only someone holding the key can make a matching tag (RFC 2104).
- **Encryption and decryption**: locking content with a key, and opening it again with a key. When both sides use the same key it's a **symmetric-key cipher**; AES is the best known. **AES-GCM** is an authenticated cipher (Authenticated Encryption with Associated Data, AEAD) that also catches tampering.
- **Nonce**: a value used fresh for every locking. It's also called an initialization vector (IV).
- **Salt**: a random value added to each password, so the same password gives different stored hashes.

Think of encoding as **writing the same words in another script** (like braille), a hash as **taking a fingerprint** (it identifies a person, but you can't build the person from it), and encryption as **a locked box** (it opens only with the key).

## Step by step

Let's feed the same text, `hi!` (3 bytes), to each of the three tools. The numbers in the picture were computed by a script. The key in the encryption row is a demo value for the picture (the bytes 0 to 31), not a secret.

::: sketch
```json
{"caption":"The same text hi! through encoding (Base64), hashing (SHA-256) and encryption (AES-256-GCM)","kind":"frames","width":860,"height":510,"frames":[{"title":"start","add":[{"id":"in","type":"text","x":20,"y":28,"label":"input: hi! → bytes 68 69 21","tone":"red","size":20},{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 encoding","size":19,"tone":"gray"},{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 hash","size":19,"tone":"gray"},{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM encryption","size":19,"tone":"gray"}],"note":"The input is the three characters `hi!`, that is the bytes 68 69 21. A byte is 8 bits, so that's **24 bits** in all. We feed this same input to each tool in turn.","guess":{"ask":"How many bits at a time does Base64 cut the 24 bits into?","choices":["4 bits","6 bits","8 bits"],"answer":["6 bits"]}},{"title":"6 bits at a time","add":[{"id":"in","type":"text","x":20,"y":28,"label":"input: hi! → bytes 68 69 21","size":20},{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 encoding","size":19,"tone":"blue","fill":"hachure"},{"id":"r0","type":"text","x":256,"y":68,"label":"bits 01101000 01101001 00100001","tone":"red","size":19},{"id":"r1","type":"text","x":256,"y":100,"label":"6 at a time 011010 000110 100100 100001 → 26 6 36 33","tone":"red","size":19}],"note":"Base64 cuts the 24 bits into four pieces of ==6 bits==. Six bits hold a value from 0 to 63, so the pieces are **26, 6, 36, 33**."},{"title":"Base64 letters","add":[{"id":"r0","type":"text","x":256,"y":68,"label":"bits 01101000 01101001 00100001","size":19},{"id":"r1","type":"text","x":256,"y":100,"label":"6 at a time 011010 000110 100100 100001 → 26 6 36 33","size":19},{"id":"r2","type":"text","x":256,"y":132,"label":"letters aGkh · back aGkh → hi! (no key)","tone":"red","size":19}],"note":"Look each value up in the alphabet (A–Z, a–z, 0–9, +, /) and you get **aGkh**. There's no key, so anyone can turn aGkh back into hi!. ==It hides nothing==.","guess":{"ask":"How many bytes is a SHA-256 result?","choices":["3 bytes","32 bytes","depends on input"],"answer":["32 bytes"]}},{"title":"hash","add":[{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 encoding","size":19},{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 hash","size":19,"tone":"blue","fill":"hachure"},{"id":"r2","type":"text","x":256,"y":132,"label":"letters aGkh · back aGkh → hi! (no key)","size":19},{"id":"r3","type":"text","x":256,"y":194,"label":"hi! → c0ddd62c7717180e… (32 bytes)","tone":"red","size":19}],"note":"SHA-256 sums up any input, however long, in **32 bytes** (256 bits). The picture shows only the first 8 bytes, in hex.","guess":{"ask":"Change hi! to hi?. What happens to the hash?","choices":["almost the same","totally different"],"answer":["totally different"]}},{"title":"change one letter","add":[{"id":"r3","type":"text","x":256,"y":194,"label":"hi! → c0ddd62c7717180e… (32 bytes)","size":19},{"id":"r4","type":"text","x":256,"y":226,"label":"hi? → 5351e1e71cbf014b… (32 bytes)","tone":"red","size":19},{"id":"r5","type":"text","x":256,"y":258,"label":"134 of 256 bits differ · back: impossible","tone":"red","size":19}],"note":"Change just the last character to `hi?` and the hash is completely different: **134 of the 256 bits** differ. There's no way to get the original back from a hash."},{"title":"encrypt","add":[{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 hash","size":19},{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM encryption","size":19,"tone":"blue","fill":"hachure"},{"id":"r4","type":"text","x":256,"y":226,"label":"hi? → 5351e1e71cbf014b… (32 bytes)","size":19},{"id":"r5","type":"text","x":256,"y":258,"label":"134 of 256 bits differ · back: impossible","size":19},{"id":"r6","type":"text","x":256,"y":320,"label":"key 00 01 02 … 1f (demo value, not a secret)","tone":"red","size":19},{"id":"r7","type":"text","x":256,"y":352,"label":"nonce …01 → ciphertext 7d bf 9e, tag 916f90ea…","tone":"red","size":19}],"note":"Encryption locks with a **key** and a **nonce**. The ciphertext is 3 bytes, like the original, plus a **16-byte tag** that catches tampering. The picture shows the tag's first 4 bytes.","guess":{"ask":"Lock the same text again with a new nonce?","choices":["same ciphertext","different ciphertext"],"answer":["different ciphertext"]}},{"title":"new nonce","add":[{"id":"r6","type":"text","x":256,"y":320,"label":"key 00 01 02 … 1f (demo value, not a secret)","size":19},{"id":"r7","type":"text","x":256,"y":352,"label":"nonce …01 → ciphertext 7d bf 9e, tag 916f90ea…","size":19},{"id":"r8","type":"text","x":256,"y":384,"label":"nonce …02 → ciphertext a1 18 0f, tag 783c3212…","tone":"red","size":19}],"note":"Same key, same text, but ==a new nonce== gives a completely different ciphertext and tag. That's why a nonce must never be reused with the same key.","guess":{"ask":"What happens if you open it with a wrong key?","choices":["garbage text","an error"],"answer":["an error"]}},{"title":"open","add":[{"id":"r8","type":"text","x":256,"y":384,"label":"nonce …02 → ciphertext a1 18 0f, tag 783c3212…","size":19},{"id":"r9","type":"text","x":256,"y":416,"label":"open: right key → hi! · wrong key → error","tone":"red","size":19}],"note":"Opening with the right key gives hi!. With a wrong key you don't get garbage; you get an **error**, because the tag doesn't match and the change is caught."},{"title":"summary","add":[{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM encryption","size":19},{"id":"r9","type":"text","x":256,"y":416,"label":"open: right key → hi! · wrong key → error","size":19},{"id":"sum","type":"text","x":20,"y":470,"label":"undo: encoding anyone · hash no one · encryption key holders","tone":"blue","size":20}],"note":"The difference between the three is **who can undo it**: anyone for encoding, no one for a hash, and only key holders for encryption."}]}
```
:::

From the top, the rows are encoding, hashing and encryption. Blue shading is the tool in use; red text is a value that just appeared.

Here's the same in Python. Python's standard library has no cipher such as AES, so this shows encoding, hashing, HMAC and password hashing only.

```python
import base64, hashlib, hmac

msg = "hi!".encode()                                     # characters → bytes 68 69 21
enc = base64.b64encode(msg)
print("encode", enc, "→ back", base64.b64decode(enc))     # anyone can undo it, no key

for m in [b"hi!", b"hi?"]:                               # one character apart, totally different values
    d = hashlib.sha256(m).digest()
    print("hash  ", m, d.hex()[:16], "…", len(d), "bytes")

key = b"demo-key-not-a-secret"                           # a demo key; real keys are made at random
tag = hmac.new(key, b"amount=1000", hashlib.sha256).hexdigest()
other = hmac.new(key, b"amount=9000", hashlib.sha256).hexdigest()
print("HMAC  ", tag[:16], "… same tag after changing the content?", hmac.compare_digest(tag, other))

for salt in [b"salt-A", b"salt-B"]:                     # real salts are random, e.g. os.urandom(16)
    h = hashlib.pbkdf2_hmac("sha256", b"1234", salt, 600_000)
    print("password 1234 +", salt, h.hex()[:16], "…")
```

Output

```text
encode b'aGkh' → back b'hi!'
hash   b'hi!' c0ddd62c7717180e … 32 bytes
hash   b'hi?' 5351e1e71cbf014b … 32 bytes
HMAC   5ae6b7d50ee5d982 … same tag after changing the content? False
password 1234 + b'salt-A' b5864978d9cec145 …
password 1234 + b'salt-B' 44b16a68dfd8f1c2 …
```

## Why it works

1. **Encoding is for delivery.** To carry bytes over paths that only take text, such as email, URLs and JSON, it uses only 64 safe characters. Six bits hold 64 values, exactly one character's worth.
2. **Hashing is for comparing.** Without knowing the original, "same input, same value" is enough to check for tampering or a password. Since it can't be undone, a leaked stored value doesn't reveal the original straight away.
3. **Anyone can compute a plain hash.** Change the content and the hash together and you have a forgery. HMAC mixes in a key so that whoever lacks the key can't make a matching tag.
4. **Salt and slow hashes**: without salt, the same password gives the same hash, so a table built in advance finds it at once. OWASP says fast hashes such as SHA-256 let attackers make guesses quickly, so they're wrong for storing passwords. It recommends Argon2id, scrypt, bcrypt or PBKDF2 (600,000 rounds or more) instead.

## Where it breaks

- **Never reuse a nonce**: authenticated encryption assumes a nonce is never used twice with the same key (RFC 5116 §2.1, "MUST be distinct"). That's why the same text turned into different ciphertext for each nonce in the picture.
- **Python's `hash()` isn't for security**: string hash values change from one run to the next. It's meant for hash tables.
- **Base64 hides nothing**: the middle part of a login token (JWT) is Base64url too, so anyone can read it.
- **Compare in constant time**: `==` stops early at the first difference, which can leak timing. Use `hmac.compare_digest` instead.

::: fold
**If you know JavaScript**

Node.js's `crypto` module has AES. The key and nonce are random each run, so only the properties are printed. The browser's `btoa()` treats each character as one byte, so text beyond Latin-1 (like €) must be turned into UTF-8 bytes first.

```js
const crypto = require("node:crypto");

function encrypt(key, text) {
  const iv = crypto.randomBytes(12);                     // a fresh value every time (nonce)
  const c = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return { iv, ct, tag: c.getAuthTag() };
}
function decrypt(key, { iv, ct, tag }) {
  const d = crypto.createDecipheriv("aes-256-gcm", key, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(ct), d.final()]).toString("utf8");
}

const key = crypto.randomBytes(32);                      // a 256-bit secret key
const box1 = encrypt(key, "hi!"), box2 = encrypt(key, "hi!");
console.log("ciphertext", box1.ct.length, "bytes · tag", box1.tag.length, "bytes");
console.log("same text locked twice, same ciphertext?", box1.ct.equals(box2.ct));
console.log("open with the right key:", decrypt(key, box1));
try {
  decrypt(crypto.randomBytes(32), box1);
} catch (e) {
  console.log("open with a wrong key:", e.message);
}
console.log("btoa('hi!') =", btoa("hi!"));
try {
  btoa("€");
} catch (e) {
  console.log("btoa('€') →", e.name);
}
```

Output

```text
ciphertext 3 bytes · tag 16 bytes
same text locked twice, same ciphertext? false
open with the right key: hi!
open with a wrong key: Unsupported state or unable to authenticate data
btoa('hi!') = aGkh
btoa('€') → InvalidCharacterError
```
:::

## Check yourself

::: check
Why is the Base64 of `hi!` exactly four characters?

3 bytes are 24 bits. Cut into 6-bit pieces, that's four pieces, and each piece is one character.
:::

::: check
Why doesn't attaching a plain SHA-256 stop forgery, while HMAC does?

An attacker can change the content, compute a new SHA-256 and attach it. HMAC needs the secret key to compute, so an attacker without the key can't make a matching tag.
:::

::: check
Without looking, describe how a password is stored and checked.

At sign-up, make a random salt, compute a slow hash of salt plus password, and store both. At login, repeat the same computation with the stored salt and compare it with the stored value in constant time.
:::
