---
{
  "title": "DNS Record Types",
  "summary": "A ties a name to a number, CNAME ties a name to another name, MX is for mail, TXT for proof and NS for who is in charge."
}
---
## Why bother?

You are connecting a site to your domain, and the instructions say: "Put this number in an A record, or this name in a CNAME." Which one? Does it matter?

A name server's book can hold several kinds of facts about one name. Where the website is, who takes the mail and the proof that the name is yours are all different facts. **The type of a record says what is being asked about the name.** Know the types, and you stop copying instructions blindly and see why it goes in that field.

## Names first

- **DNS record (resource record)**: one line in the book: a name, a type, a value and a TTL.
- **A record (Address)**: name → IPv4 address. For example `example.com` → 192.0.2.10.
- **AAAA record**: name → IPv6 address. An IPv6 address is four times as long, hence four As. Say "quad A".
- **CNAME record (Canonical Name)**: name → **another name**. It means "the real name is this one, go and ask there".
- **MX record (Mail Exchange)**: the name of the server that takes this domain's mail. The one with the smaller number is tried first.
- **TXT record**: free text. It is used to prove that a domain is yours and to list which servers may send mail in its name.
- **NS record (Name Server)**: the name server in charge of this name.
- **Zone apex (root domain)**: the bare name with nothing like `www` in front, such as `example.com`. Settings screens often write it as `@`.

Think of the contacts on your phone. An A record is "Mom: 010-…", the number written down. A CNAME is "homeroom teacher: see Mr. Kim", **a pointer to another entry**. When Mr. Kim changes his number, the teacher entry is still right without being touched.

## Where we start

Our made-up bakery has bought `example.com`, and the book is empty. It wants four things.

1. `example.com` and `www.example.com` open our own server (192.0.2.10).
2. `shop.example.com` opens a store service run by another company (`shops.example.net`).
3. A mail company takes the order mail.
4. Nobody else can send fake mail in our name.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Fill the book line by line; a visitor follows names until an A turns up", "width": 480, "height": 400, "frames": [{"title": "A: a number", "note": "The bare name (`@`) gets our server's number. Ask, and the answer comes **at once**.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "red"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18, "tone": "red"}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "…", "size": 18, "tone": "mute"}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "…", "size": 18, "tone": "mute"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "where is example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ 192.0.2.10", "size": 17, "tone": "blue"}], "guess": {"ask": "www should open the same server, and the number should live in one place only. How?", "choices": ["another A", "CNAME to the bare name", "MX"], "answer": ["CNAME to the bare name"]}}, {"title": "CNAME: another name", "note": "`www` points to a **name**, not a number. The visitor asks again with that name and gets the number.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18, "tone": "red"}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "red"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18, "tone": "red"}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "…", "size": 18, "tone": "mute"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "where is www.example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "www.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ example.com", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 192.0.2.10", "size": 17, "tone": "blue"}]}, {"title": "someone else's service", "note": "`shop` points to the name the store company gave us. The number is in **that company's book**.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18, "tone": "red"}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "red"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18, "tone": "red"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "th", "type": "text", "x": 14, "y": 262, "label": "the store's book: A 198.51.100.7", "size": 16, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "where is shop.example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "shop.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ shops.example.net", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 198.51.100.7", "size": 17, "tone": "blue"}], "guess": {"ask": "The store company moves its server. How many of our lines change?", "choices": ["none", "one", "all"], "answer": ["none"]}}, {"title": "they move house", "note": "The number in their book changed. Ours is **the same**, and visitors reach the new address. ==This is what a CNAME is for==.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "th", "type": "text", "x": 14, "y": 262, "label": "the store's book: A 203.0.113.9", "size": 16, "tone": "red"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "where is shop.example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "shop.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ shops.example.net", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 203.0.113.9", "size": 17, "tone": "blue"}], "guess": {"ask": "Where does mail for example.com go? Which line decides?", "choices": ["A", "MX", "CNAME"], "answer": ["MX"]}}, {"title": "MX: who takes the mail", "note": "The web goes to our server and mail to the mail company. **With another type, the same name has another answer**.", "remove": ["th", "p1", "p2"], "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "@", "size": 18, "tone": "red"}, {"id": "k3", "type": "text", "x": 110, "y": 170, "label": "MX", "size": 18, "tone": "red"}, {"id": "v3", "type": "text", "x": 210, "y": 170, "label": "10 mail.example.net", "size": 18, "tone": "red"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "who takes mail for example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 322, "label": "→ mail.example.net", "size": 17, "tone": "blue"}]}, {"title": "TXT: a public note", "note": "This text (SPF) says that only the servers in our MX may send mail in our name. Receivers read it to catch fakes.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "name", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "type", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "value", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "@", "size": 18}, {"id": "k3", "type": "text", "x": 110, "y": 170, "label": "MX", "size": 18, "tone": "blue"}, {"id": "v3", "type": "text", "x": 210, "y": 170, "label": "10 mail.example.net", "size": 18}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "@", "size": 18, "tone": "red"}, {"id": "k4", "type": "text", "x": 110, "y": 206, "label": "TXT", "size": 18, "tone": "red"}, {"id": "v4", "type": "text", "x": 210, "y": 206, "label": "v=spf1 mx -all", "size": 18, "tone": "red"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "who may send mail as example.com?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 322, "label": "→ v=spf1 mx -all", "size": 17, "tone": "blue"}]}]}
```
:::

The table at the top is our name server's book. The line below it is the path an answer follows when a visitor asks. Red marks what was written or changed in that step.

Here is the heart of the picture, following names, as code.

```python
ours = {("example.com", "A"): "192.0.2.10",
        ("www.example.com", "CNAME"): "example.com",
        ("shop.example.com", "CNAME"): "shops.example.net"}
theirs = {("shops.example.net", "A"): "198.51.100.7"}      # the store company's book

def lookup(name):
    path = [name]
    book = {**ours, **theirs}
    while (name, "A") not in book:                          # no A here: follow the CNAME
        name = book[(name, "CNAME")]
        path.append(name)
    return " → ".join(path + [book[(name, "A")]])

print(lookup("www.example.com"))
print(lookup("shop.example.com"))
theirs[("shops.example.net", "A")] = "203.0.113.9"          # the store company moved its server
print(lookup("shop.example.com"))
```

Output

```text
www.example.com → example.com → 192.0.2.10
shop.example.com → shops.example.net → 198.51.100.7
shop.example.com → shops.example.net → 203.0.113.9
```

Not one letter of our own book changed, yet `shop` goes to the new address.

## Why it works

1. **Your own server: use A.** You choose the address and you change it, so write it down directly.
2. **Someone else's server: use CNAME.** They change their address whenever they like. Copy the number and it breaks on that day. Write the name and you follow along.
3. **But a name with a CNAME can have no other records.** You said the real name is over there, so mail and proof have to be asked for over there too (RFC 1034).
4. **So the bare name can't have a CNAME.** `example.com` must have NS records, which clashes with rule 3. That is why instructions say "A for the bare name, CNAME for `www`".
5. **Companies built a way round it.** With an alias record in Route 53, or CNAME flattening at Cloudflare, you write a name on the screen, and when someone asks they look up its IP and answer with an A. That way even a bare name can point to someone else's name.

## Where it breaks

- **Don't put `https://` or a path in a CNAME.** It joins names only. Sending people to a path such as `example.com/shop` is a job for a redirect on the web server.
- **Pointing at them doesn't mean they will let you in.** You also have to tell the service that `shop.example.com` is yours. If you don't, visitors get a certificate error or "no such site".
- **Delete CNAMEs you no longer use.** If you cancel the store service and leave the CNAME, someone else may take that spot and put up a page under your name.
- **Don't forget mail.** People often move a whole name server just for the website and leave MX and TXT behind.
- **Never put a secret in TXT.** DNS is a public book that anyone may ask.

## Compared with

| What you want | Record | What the value looks like |
| --- | --- | --- |
| Open my own server by name | A (AAAA for IPv6) | a number address |
| Open someone else's service by name | CNAME | a name |
| Open someone else's service at the bare name | alias or CNAME flattening, otherwise A | a name or a number address |
| Receive this domain's mail | MX | a priority number and a mail server's name |
| Prove the domain is mine | TXT | the text they tell you to add |
| Say who may send mail in my name | TXT | text starting with `v=spf1` (SPF) |
| Say which name server is in charge | NS | a name server's name |
| Say who may issue certificates | CAA | the name of an authority |

People mix up a CNAME and a **redirect**. With a CNAME the address bar stays the same and only the lookup changes behind the scenes. With a redirect the web server says "go there", and the address bar changes.

## Check yourself

::: check
You are connecting `www.example.com` to a hosting service. Which is better, A or CNAME?

CNAME. The hosting company can change its server addresses. Point to the name and you follow when it does.
:::

::: check
The screen won't let you add a CNAME to `example.com`. Why not?

The bare name must have NS records, and a name with a CNAME can't have any others. Use an A record, or a DNS company that offers aliases or CNAME flattening.
:::

::: check
Write the book without looking: the bare name is your server, `www` is the bare name, `blog` is someone else's blog service, and a mail company takes the mail.

`@ A 192.0.2.10`, `www CNAME example.com`, `blog CNAME (the name the blog service gave you)`, `@ MX 10 (the mail company's server name)`. Add the TXT the mail company asks for and it is complete.
:::
