---
{
  "title": "Public-key cryptography and digital signatures",
  "summary": "What you lock with a public key only the private key opens. A signature is made with the private key and anyone checks it with the public key."
}
---
## Why bother?

How do you send your card number secretly to a shopping site you've never talked to before? And how do you know that "please send me 10,000 won" really came from your friend?

The simplest method is a cipher that **locks and opens with the same key**. But then both sides must share the key in advance. If you had a safe way to send the key, you wouldn't need the cipher in the first place. It gets worse with more people. With a different key for every pair, 10 people need 45 keys and 1,000 people need 499,500 (n people need n × (n − 1) ÷ 2).

Public-key cryptography needs just **one key pair per person**: 1,000 people, 1,000 pairs. The same pair can also make a **digital signature** that proves who sent something. JWT tokens and HTTPS certificates, coming up next, stand on top of this.

## Names first

- **Symmetric-key cryptography**: a cipher whose locking key and opening key are the same.
- **Public-key cryptography**: a cipher that uses two different keys as a pair (a key pair). Also called asymmetric cryptography.
- **Public key and private key**: the two keys of a pair. The public key can be shown to anyone; only the owner has the private key. FIPS 186-5 says "public keys may be known by the public; private keys must be kept secret".
- **Encryption and decryption**: lock with the public key (encryption), open with the matching private key (decryption).
- **Digital signature**: a value made with the private key and checked with the public key. FIPS 186-5 says digital signatures "are used to detect unauthorized modifications to data and to authenticate the identity of the signatory". The checking is called **verification**.
- **Message digest**: a message shrunk to a fixed length by a hash function. FIPS 186-5 §3.2 says a message digest is generated before an RSA signature is made.
- **HMAC (Hash-based Message Authentication Code)**: a check value made from a secret key that two people share, plus a hash function (RFC 2104).
- **Certificate**: a document that says "this public key belongs to so-and-so", signed by an authority you already trust. RFC 5280 §3.1 says certificates bind public keys to their owners, and a trusted Certificate Authority (CA) asserts that binding by signing.

Three words for the arithmetic:

- **Power (exponent)**: multiplying a number by itself several times. 9³ is 9 × 9 × 9 = 729.
- **Modulo (mod)**: keeping only the remainder after a division. 729 divided by 55 is 55 × 13 = 715 with 14 left over, written "729 mod 55 = 14".
- **Least common multiple (LCM)**: the smallest number both numbers divide into. The LCM of 4 and 10 is 20.

As an everyday picture, a public key is an **open padlock**. I make lots of open padlocks and hand them to anyone. Anyone can put something in a box and snap the padlock shut, but only I have the key that opens it (the private key). A digital signature is a **wax seal**. Only I can press my seal, and anyone can compare the mark with a sample of the seal (the public key). Here the picture bends: a real wax seal always looks the same, but a digital signature **changes with the message**. That's why you can't peel a signature off and stick it on another message.

## Where we start

Let's build RSA, one public-key method (RFC 8017, PKCS #1), with tiny numbers. **This is a toy for seeing the idea. Real systems never do it this way.**

| Value | How it's made | Who knows it? |
|---|---|---|
| primes p = 5, q = 11 | any two primes | only me |
| modulus n = 55 | 5 × 11 | everyone (public key) |
| λ(n) = 20 | LCM of 4 (= p − 1) and 10 (= q − 1) | only me |
| public exponent e = 3 | shares no factor but 1 with 20 | everyone (public key) |
| private exponent d = 7 | 3 × 7 = 21 leaves 1 when divided by 20 | only me (private key) |

These conditions come from RFC 8017 §3.1–3.2: the public exponent is between 3 and n − 1 and shares no factor but 1 with λ(n), and the private exponent makes "e × d divided by λ(n) leave 1". λ is the Greek letter lambda.

There are two jobs:

1. A friend sends me one number (**9**) secretly.
2. I sign a message (`send 10000`, "send 10,000 won") and send it.

Real standards are much bigger. FIPS 186-5 §5.1 requires the modulus (n) of a signing RSA key to be **2048 bits or longer**, and Appendix A.1.1 requires the public exponent to be an odd number greater than 2¹⁶ and less than 2²⁵⁶. A 2048-bit number has 617 decimal digits.

## Step by step

Four rules, the same as the primitives in RFC 8017 §5.1–5.2:

- Lock: raise the message number to the public exponent (3), divide by 55, and send the remainder.
- Open: raise what you received to the private exponent (7), divide by 55, and read the remainder.
- Sign: raise the message's hash to the private exponent (7), divide by 55; the remainder is the signature.
- Verify: raise the signature to the public exponent (3), divide by 55; if the remainder equals the message's hash, it passes.

::: sketch
```json
{"caption": "Toy RSA (n = 55): lock with the public key, open with the private key; sign privately, anyone verifies", "kind": "frames", "width": 960, "height": 470, "frames": [{"title": "make a key pair", "add": [{"id": "me", "type": "text", "x": 24, "y": 44, "label": "me", "size": 26}, {"id": "you", "type": "text", "x": 640, "y": 44, "label": "friend · anyone", "size": 24}, {"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "private key d = 7", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "tone": "blue", "fill": "solid", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62, "tone": "blue"}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62, "tone": "blue"}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78, "tone": "blue"}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "public key n = 55, e = 3", "tone": "blue", "size": 20}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "p = 5, q = 11 (secret) → n = 5 × 11 = 55", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "λ = least common multiple of 4 and 10 = 20", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "e = 3, d = 7 → 3 × 7 = 21 = 20 + 1", "tone": "red", "size": 22}], "note": "Make a key pair from two tiny primes, 5 and 11. Their product 55 and the exponent 3 are the **public key**; the exponent 7 is the **private key**. 7 was picked so that 3 × 7 = 21 leaves ==1== when divided by 20. The open padlock (public key) goes to everyone.", "guess": {"ask": "A friend locks 9 with the public key: what's the remainder of 9³ ÷ 55?", "choices": ["9", "14", "27"], "answer": ["14"]}}, {"title": "lock with the public key", "add": [{"id": "midB", "type": "box", "x": 420, "y": 100, "w": 120, "h": 70, "label": "14", "tone": "red", "fill": "solid", "size": 22}, {"id": "midL", "type": "line", "x": 442, "y": 100, "x2": 442, "y2": 66, "tone": "red"}, {"id": "midT", "type": "line", "x": 442, "y": 66, "x2": 518, "y2": 66, "tone": "red"}, {"id": "midR", "type": "line", "x": 518, "y": 66, "x2": 518, "y2": 100, "tone": "red"}, {"id": "arr", "type": "arrow", "x": 690, "y": 140, "x2": 556, "y2": 140, "tone": "red"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "9³ = 9 × 9 × 9 = 729", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "729 = 55 × 13 + 14 → remainder 14", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "Outsiders see only 14", "tone": "red", "size": 22}], "note": "A friend locks the number 9 with the public key. 9 cubed is 729, and 729 divided by 55 leaves ==14==. That's snapping the padlock shut. Anyone with the public key can lock, but nobody can turn 14 back into 9 with the public key.", "guess": {"ask": "Open 14 with the private key: what's the remainder of 14⁷ ÷ 55?", "choices": ["9", "14", "55"], "answer": ["9"]}}, {"title": "open with the private key", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20, "tone": "red"}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118, "tone": "red"}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136, "tone": "red"}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136, "tone": "red"}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "private key d = 7", "tone": "red", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "public key n = 55, e = 3", "size": 20}, {"id": "midB", "type": "box", "x": 420, "y": 100, "w": 120, "h": 70, "label": "9", "tone": "blue", "fill": "solid", "size": 22}, {"id": "midL", "type": "line", "x": 442, "y": 100, "x2": 442, "y2": 66, "tone": "blue"}, {"id": "midT", "type": "line", "x": 442, "y": 66, "x2": 518, "y2": 66, "tone": "blue"}, {"id": "midR", "type": "line", "x": 518, "y": 66, "x2": 518, "y2": 82, "tone": "blue"}, {"id": "arr", "type": "arrow", "x": 410, "y": 140, "x2": 230, "y2": 140, "tone": "blue"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "14⁷ = 105,413,504", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "105,413,504 = 55 × 1,916,609 + 9 → 9", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "Only the private key 7 gives back 9", "tone": "blue", "size": 22}], "note": "I open it with the private key. 14 to the seventh power, divided by 55, leaves ==9==. The original number is back. I'm the only one who knows the 7 (the private key)."}, {"title": "hash the message", "remove": ["midB", "midL", "midT", "midR", "arr"], "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "private key d = 7", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "tone": "red", "size": 22}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "message \"send 10000\"", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "SHA-256 = 81ff1afa4fded04c…", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "that number divided by 55 leaves 24 (toy hash)", "tone": "red", "size": 22}], "note": "Now the other direction: **signing**. First shrink the message `send 10000` with the SHA-256 hash; since this is a toy, keep only the remainder after dividing by 55 (==24==). Real signatures also sign the hash rather than the message.", "guess": {"ask": "Sign the hash 24 with the private key: what's the remainder of 24⁷ ÷ 55?", "choices": ["7", "24", "29"], "answer": ["29"]}}, {"title": "sign with the private key", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20, "tone": "red"}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118, "tone": "red"}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136, "tone": "red"}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136, "tone": "red"}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "private key d = 7", "tone": "red", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "red", "fill": "solid"}, {"id": "arr", "type": "arrow", "x": 206, "y": 132, "x2": 410, "y2": 196, "tone": "red"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "24⁷ = 4,586,471,424", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "4,586,471,424 = 55 × 83,390,389 + 29 → signature 29", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "Send the message with the signature (29)", "tone": "red", "size": 22}], "note": "Raise the hash 24 to the **private key (7)** and divide by 55: the remainder is ==29==. That's the signature, the wax seal. Without the private key you can't make this seal.", "guess": {"ask": "Verify with the public key: what's the remainder of 29³ ÷ 55?", "choices": ["3", "24", "29"], "answer": ["24"]}}, {"title": "verify with the public key", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "private key d = 7", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "tone": "blue", "fill": "solid", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62, "tone": "blue"}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62, "tone": "blue"}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78, "tone": "blue"}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "public key n = 55, e = 3", "tone": "blue", "size": 20}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "blue", "fill": "solid"}, {"id": "arr", "type": "arrow", "x": 696, "y": 156, "x2": 490, "y2": 202, "tone": "blue"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "29³ = 24,389 = 55 × 443 + 24 → 24", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "The received message hashes to 24 too", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "24 = 24 → passes ✓", "tone": "blue", "size": 22}], "note": "Anyone who receives it checks with the **public key (3)**. 29 cubed, divided by 55, leaves 24, and hashing the received message also gives 24. They ==match==, so it passes.", "guess": {"ask": "If someone changes 10000 to 90000, does the check pass?", "choices": ["passes", "fails"], "answer": ["fails"]}}, {"title": "tamper with it", "remove": ["arr"], "add": [{"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "public key n = 55, e = 3", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 90000", "tone": "red", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "gray", "fill": "solid"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "hash of \"send 90000\" = 39", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "29³ divided by 55 still leaves 24 (same seal)", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "39 ≠ 24 → fails ✗", "tone": "red", "size": 22}], "note": "Someone changed the amount to `send 90000` on the way. This message hashes to **39**. But opening the seal (29) with the public key still gives 24. 39 and 24 differ, so it ==fails==. A seal that fits 39 would need the private key."}, {"title": "what a signature tells you", "add": [{"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "red", "fill": "solid"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "✓ The content wasn't changed (integrity)", "tone": "blue", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "✓ The private-key holder signed it (who)", "tone": "blue", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "✗ It doesn't hide the content (anyone can read it)", "tone": "red", "size": 22}], "note": "To sum up: when a signature passes, you know ==the content is unchanged== and ==the private-key holder made it==. But the message `send 10000` was readable by anyone all along. A signature **does not hide** anything."}]}
```
:::

On the left is me, holding the private key; on the right are my friend and everyone else, holding the public key. Red lines are the calculation just done; blue lines are results that checked out. From scene (d) on it's signing, so the key that gets used switches sides.

Here is the same arithmetic in Python. `pow(base, exponent, modulus)` finds the remainder of a power quickly, and an exponent of −1 finds "the number that multiplies to leave remainder 1" (since Python 3.8).

```python
import hashlib
from math import gcd

# Toy RSA. Real systems never do it this way.
p, q = 5, 11                                   # two secret primes
n = p * q                                      # 55: public
lam = (p - 1) * (q - 1) // gcd(p - 1, q - 1)   # λ(n) = LCM of 4 and 10 = 20: secret
e = 3                                          # public exponent
d = pow(e, -1, lam)                            # e × d leaves 1 when divided by λ: secret
print("public:", (n, e), "private:", d)

c = pow(9, e, n)                               # lock with the public key
print("lock 9 ->", c, "| open", c, "->", pow(c, d, n))

def toy_hash(text):                            # SHA-256 value mod n (a toy hash)
    return int(hashlib.sha256(text.encode()).hexdigest(), 16) % n

s = pow(toy_hash("send 10000"), d, n)          # sign with the private key
print("hash", toy_hash("send 10000"), "-> signature", s)

for got in ("send 10000", "send 90000"):       # anyone verifies with the public key
    print(got, "| hash", toy_hash(got), "| s^e mod n", pow(s, e, n), "| ok", pow(s, e, n) == toy_hash(got))
```

Output

```text
public: (55, 3) private: 7
lock 9 -> 14 | open 14 -> 9
hash 24 -> signature 29
send 10000 | hash 24 | s^e mod n 24 | ok True
send 90000 | hash 39 | s^e mod n 24 | ok False
```

In the output, `s^e mod n` is short for "the signature raised to the public exponent, divided by n, remainder".

## Why it works

1. Multiply the two exponents: 3 × 7 = 21 = 20 + 1. That's exactly 1 more than a multiple of 20 (λ).
2. λ(n) is the number with this property: "any number that shares no factor but 1 with 55, multiplied by itself 20 times, leaves 1 when divided by 55". So 21 times gives 1 × the original number: **it comes back**. In fact all of 0 to 54 come back, even the multiples of 5 and 11.
3. Locking then opening is a cube followed by a seventh power: a 21st power. Signing then verifying is a seventh power followed by a cube: also a 21st power. Only the order differs, so **both return the starting number**.
4. To work out the private exponent (7) you need λ(n), which means knowing p and q. The public key only has n = 55. That's why FIPS 186-5 §5.1 says p, q and d must be kept secret. RFC 8017 explains its security on the assumption that "computing e-th roots modulo n is infeasible".

```python
n, e, d, lam = 55, 3, 7, 20
print(e * d, (e * d) % lam)                              # 21 divided by 20 leaves 1
print(all(pow(m, lam, n) == 1 for m in range(1, n) if m % 5 and m % 11))  # m not a multiple of 5 or 11
print(all(pow(m, e * d, n) == m for m in range(n)))      # every number 0 to 54 comes back
print(pow(pow(9, e, n), d, n), pow(pow(24, d, n), e, n)) # lock then open, sign then verify
```

Output

```text
21 1
True
True
9 24
```

::: why
One property, "the 21st power comes back to where it started", is used in two directions. Use the public exponent first and you get encryption: anyone locks, only the owner opens. Use the private exponent first and you get a signature: only the owner makes it, anyone checks it.
:::

## Where it breaks

- **Toy sizes break at once**: try dividing 55 by 2, 3, 4, … and it splits into 5 × 11 straight away, which gives away the private exponent 7. The overheard ciphertext 14 falls too: lock every number from 0 to 54 and you see it was 9. And the toy hash has only 55 possible values, so the message `send 10064` also hashes to 24 and the signature 29 passes for it unchanged.

```python
import hashlib
from math import gcd

n, e = 55, 3                                    # the attacker knows only the public key
p = next(k for k in range(2, n) if n % k == 0)  # look for a number that divides 55, from 2 up
q = n // p
print("factors", p, q, "-> private d", pow(e, -1, (p - 1) * (q - 1) // gcd(p - 1, q - 1)))

c = 14                                          # an overheard ciphertext
print("guess m", [m for m in range(n) if pow(m, e, n) == c])   # lock every candidate and compare

def toy_hash(text):
    return int(hashlib.sha256(text.encode()).hexdigest(), 16) % n

fake = next(f"send {k}" for k in range(10001, 100000) if toy_hash(f"send {k}") == 24)
print("same toy hash", fake, toy_hash(fake))    # the signature 29 passes for this message too

print("2048-bit n has", len(str(2 ** 2047)), "to", len(str(2 ** 2048 - 1)), "digits")
```

Output

```text
factors 5 11 -> private d 7
guess m [9]
same toy hash send 10064 24
2048-bit n has 617 to 617 digits
```

- **Textbook RSA is never used as is**: with bare powers and no padding, the same message always gives the same ciphertext, so locking candidates (as above) is enough to guess the content. RFC 8017 §5 says the primitives "are not intended to provide security apart from a scheme". Real use goes through schemes such as RSAES-OAEP for encryption (§7.1) and RSASSA-PSS for signatures (§8.1), which add hashing and padding.
- **A signature keeps nothing secret**: anyone can read the signed message (`send 10000`). If the content must be hidden too, encrypt it separately.
- **One key pair, one job**: RFC 8017 §6 calls it good practice to use an RSA key pair in only one scheme, and FIPS 186-5 §5.1 says a signing key pair shall not be used for other purposes.
- **Is that public key really theirs?**: accept a fake public key and fake signatures pass too. That's why a certificate has a trusted authority vouch for who owns a public key. A certificate is, in the end, **a public key signed by someone you already trust**. The HTTPS and TLS page picks up how HTTPS uses this.
- **A failed check doesn't say why**: FIPS 186-5 §3.3 says that if verification fails, no inference can be made about whether the data is correct, only that the signature can't be verified with that public key. The message may have changed, or the public key may be wrong.

## Compared with

:::: compare
::: col
**HMAC (one shared secret key)**

A and B share the same key. Only A and B can check the value, and **anyone who can check it can also make a new one**. So it can't prove to a third party that A sent it. It's fast and simple.
:::
::: col
**Digital signature (a key pair)**

Only the signer has the private key. With the public key **anyone can check**, but nobody can make a new signature from the public key. That's why FIPS 186-5 says the recipient can use a signature "as evidence in demonstrating to a third party". This is called non-repudiation.
:::
::::

As RFC 2104 §2 defines it, HMAC mixes in the key and hashes twice (once inside, once outside). Let's try Python's `hmac` module. When comparing against a value you received, use the `hmac.compare_digest()` function instead of the `==` operator. The Python docs explain that it avoids stopping early based on the content, which reduces timing attacks (guessing the right value from how long the comparison takes).

```python
import hashlib
import hmac

key = b"shared-secret-between-A-and-B"          # the key both A and B have
tag = hmac.new(key, b"send 10000", hashlib.sha256).hexdigest()
print(tag[:16], len(tag) * 4, "bits")

def check(message, received_tag):                # the check B runs
    expected = hmac.new(key, message, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, received_tag)

print(check(b"send 10000", tag), check(b"send 90000", tag))
forged = hmac.new(key, b"send 90000", hashlib.sha256).hexdigest()   # B has the key, so B can make one too
print(check(b"send 90000", forged))
```

Output

```text
a3216b510d7175bf 256 bits
True False
True
```

The last line is the point. The value B made for `send 90000` passes the check too. So from the value alone you can't tell whether A or B made it.

| | Lock with the public key (encryption) | Sign with the private key | Attach a plain hash |
|---|---|---|---|
| Who can make it? | anyone with the public key | only the private-key owner | anyone |
| Who can open or check it? | only the private-key owner | anyone with the public key | anyone |
| What it protects | hides the content (confidentiality) | unchanged + who | only accidental damage |

With a plain hash, an attacker just changes the message, recomputes the hash and attaches it. "Who" only appears once a key is mixed in (HMAC) or a private key is used (a signature).

::: fold
**If you know JavaScript**

Node.js's `crypto` module has the same tools. Below, instead of RSA, a signing method called Ed25519 makes a key pair, signs and verifies. The keys are new on every run, so the signature bytes change each time; only the length and the check results are printed. The HMAC value matches Python's.

```javascript
const crypto = require("node:crypto");

const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
const msg = Buffer.from("send 10000");
const sig = crypto.sign(null, msg, privateKey);
console.log(sig.length, crypto.verify(null, msg, publicKey, sig), crypto.verify(null, Buffer.from("send 90000"), publicKey, sig));

const tag = crypto.createHmac("sha256", "shared-secret-between-A-and-B").update("send 10000").digest("hex");
console.log(tag.slice(0, 16));
```

Output

```text
64 true false
a3216b510d7175bf
```
:::

## Check yourself

::: check
A server and a customer share the same HMAC key. Can the server prove to a court that "the customer sent this order"? Explain it in your own words.

No. The server has the same key, so it could have made that value too; the value alone can't tell the customer and the server apart. A digital signature made with a private key that only the customer holds could prove it.
:::

::: check
Work it out yourself. With n = 55, public exponent 3 and private exponent 7, what does the number 2 lock to? And what does that open to?

2³ = 8, and 8 is smaller than 55, so the ciphertext is 8. 8⁷ = 2,097,152, and 55 × 38,130 = 2,097,150, so the remainder is 2: back to the start.
:::

::: check
Rebuild it without looking: make a key pair from p = 7, q = 11 and public exponent 7. What are n, λ(n) and the private exponent?

n = 77 and λ(n) = the LCM of 6 and 10 = 30. Since 7 × 13 = 91 = 3 × 30 + 1, the private exponent is 13.
:::

::: check
When a signature passes, name two things you learn and one thing you don't.

You learn that the message hasn't changed since it was signed (integrity), and that whoever holds the private key matching that public key signed it. You don't learn that the content was kept secret: a signature doesn't hide anything.
:::
