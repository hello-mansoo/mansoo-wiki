---
{
  "title": "Tunneling: a connection inside a connection",
  "summary": "Carry one connection inside an SSH connection that is already open. Once you know which computer opens the door, the command reads itself."
}
---
## Why bother?

You want to look into a database on a server with a program on your laptop. It does not connect. The database accepts only connections that start inside the server, and the firewall lets in nothing but port 22. Port 22 is the SSH door, the one you use to log in to the server.

So should you open the database's door, 5432, to the world? Then you can get in, but the whole world can knock as well. Programs that try one password after another will come by too.

There is another way. **Put the connection to the database inside the port 22 connection that is already allowed.** That is tunneling.

## Names first

- **Tunnel**: a way of carrying one connection inside another. At each end a program does the packing and unpacking.
- **Encapsulation**: putting data into another envelope before sending it. You met it in [the layer model](/wiki/cs/network-layers).
- **SSH (Secure Shell)**: an agreed way to log in safely to a computer far away. It checks that the server is genuine with a [public key](/wiki/cs/public-key-signature) and encrypts everything that passes. It normally uses port 22.
- **Channel**: one lane inside an SSH connection. Lanes have numbers, so your login screen and a tunnel can share one connection.
- **Loopback**: the address a computer uses for itself, written `127.0.0.1` or `localhost`. Which computer it means depends on which computer is asking.
- **Port forwarding**: passing a connection that arrives at a port on one side to an address on the other side. SSH has three kinds.
  - **Local (`-L`)**: the door opens on your computer.
  - **Remote (`-R`)**: the door opens on the server.
  - **Dynamic (`-D`)**: the door opens on your computer, and the app says each time where it wants to go. It says so in an agreed language called SOCKS.
- **Jump host**: a server you stop at first on the way to one further inside. It is also called a bastion. You name it with `-J`.

Think of **a letter inside a company envelope**. The post office reads only the address on the outside. At the company someone opens the envelope and hands the letter inside to the next desk.

## Where we start

All names and addresses are made up.

- The server `server.example.com`: SSH waits on port 22 for anyone. The database waits on `127.0.0.1:5432` for the server itself.
- The firewall: it lets in only connections to port 22.
- Your laptop: it has an app for looking at databases. It has no open door.

Now you run this command.

```bash
ssh -L 5433:localhost:5432 user@server.example.com
```

Read it piece by piece.

| Piece | Meaning | Whose job |
|---|---|---|
| `-L` | open the door on my side | |
| `5433` | the number of the new door | my laptop |
| `localhost` | the computer to connect to at the end | a name the **server** looks up |
| `5432` | the door to connect to at the end | the server connects there |
| `user@server.example.com` | where to log in | |

## Step by step

There is one rule. **The door opens at one end, and the address written after it is dialed by the other end.**

::: sketch
```json
{"caption": "ssh -L 5433:localhost:5432 user@server: which machine opens which door, and what travels inside what", "kind": "frames", "width": 640, "height": 480, "frames": [{"title": "start", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Start: only the server hears the database", "tone": "red", "size": 21}, {"id": "lap", "type": "box", "x": 16, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "lapt", "type": "text", "x": 30, "y": 76, "label": "my laptop", "size": 19}, {"id": "srv", "type": "box", "x": 428, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "srvt", "type": "text", "x": 442, "y": 76, "label": "the server", "size": 19}, {"id": "w1", "type": "box", "x": 312, "y": 56, "w": 16, "h": 126, "tone": "mute", "fill": "hachure"}, {"id": "w2", "type": "box", "x": 312, "y": 240, "w": 16, "h": 28, "tone": "mute", "fill": "hachure"}, {"id": "wl", "type": "text", "x": 241.1, "y": 288, "label": "firewall: 22 only", "tone": "mute", "size": 18}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "database app", "size": 18}, {"id": "db", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "database 5432", "size": 18}, {"id": "ss", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "SSH 22", "size": 18}, {"id": "dh", "type": "text", "x": 20, "y": 326, "label": "open doors (ports)", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 20, "y": 358, "label": "server 22 (anyone)", "size": 18}, {"id": "d1", "type": "text", "x": 20, "y": 390, "label": "server 127.0.0.1:5432 (itself)", "size": 18}, {"id": "sep", "type": "line", "x": 336, "y": 318, "x2": 336, "y2": 462, "tone": "mute"}, {"id": "eh", "type": "text", "x": 346, "y": 326, "label": "on its way now", "tone": "mute", "size": 18}, {"id": "en", "type": "text", "x": 346, "y": 368, "label": "nothing yet", "tone": "mute", "size": 18}], "note": "The database listens only on the server's own address, `127.0.0.1:5432`. Only **that same computer** can call this address. The firewall lets in connections to door 22 and nothing else.", "guess": {"ask": "From the laptop, straight to port 5432 on the server?", "choices": ["it connects", "it is blocked"], "answer": ["it is blocked"]}}, {"title": "blocked", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Going straight there fails", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "database app", "tone": "red", "size": 18}, {"id": "try", "type": "arrow", "x": 200, "y": 123, "x2": 308, "y2": 123, "tone": "red"}, {"id": "x", "type": "text", "x": 336, "y": 123, "label": "✕", "tone": "red", "size": 24}], "note": "Go from the laptop straight to port 5432 on the server and **the firewall stops you**. Without the firewall it would fail too, because the database is not listening to anything from outside."}, {"title": "the SSH connection", "remove": ["try", "x", "en"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Log in to the server with ssh", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "database app", "size": 18}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH", "tone": "red", "fill": "hachure", "size": 18}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "red", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "→ server 22 (encrypted)", "tone": "red", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "log in", "size": 18}], "note": "Run `ssh -L 5433:localhost:5432 user@server`. First **the laptop connects to port 22 on the server** and logs in. The firewall allows that way. Everything inside this connection is encrypted.", "guess": {"ask": "On which computer will door 5433 open?", "choices": ["my laptop", "the server", "both"], "answer": ["my laptop"]}}, {"title": "door 5433", "remove": ["eo", "eot", "ei"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Door 5433 opens on the laptop", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh 5433", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "laptop 127.0.0.1:5433 (me)", "tone": "red", "size": 18}, {"id": "en", "type": "text", "x": 346, "y": 368, "label": "nothing yet", "tone": "mute", "size": 18}], "note": "After the login, the ssh program on the laptop starts to listen on ==port 5433 of the laptop==. No new door opened on the server. This door, too, is for the laptop alone."}, {"title": "the app connects", "remove": ["en"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The app knocks on the laptop's door", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh 5433", "size": 18}, {"id": "a1", "type": "arrow", "x": 114, "y": 148, "x2": 114, "y2": 185, "tone": "red"}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "laptop 127.0.0.1:5433 (me)", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "connect localhost:5433", "tone": "red", "size": 18}], "note": "In the app you write the address `localhost:5433`. The app only connects to a door in its own computer. **It does not know that there is a tunnel.**", "guess": {"ask": "What does someone watching the road see?", "choices": ["5432 and the question", "22 and ciphertext", "5433 and ciphertext"], "answer": ["22 and ciphertext"]}}, {"title": "the envelope", "remove": ["a1"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The request crosses in an envelope", "tone": "red", "size": 21}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "ciphertext", "tone": "red", "fill": "hachure", "size": 18}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "red", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "→ server 22 (encrypted)", "tone": "red", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "open localhost:5432", "size": 18}], "note": "The laptop's ssh puts a request into an envelope and sends it. The request inside says 'open `localhost:5432`'. Someone watching the road sees only ==ciphertext going to port 22==.", "guess": {"ask": "Whose localhost is the localhost:5432 in the envelope?", "choices": ["my laptop's", "the server's"], "answer": ["the server's"]}}, {"title": "the server's localhost", "remove": ["eo", "eot"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The server opens it and dials", "tone": "red", "size": 21}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a2", "type": "arrow", "x": 526, "y": 186, "x2": 526, "y2": 149, "tone": "red"}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "connect localhost:5432", "tone": "red", "size": 18}], "note": "SSH on the server opens the envelope and connects to `localhost:5432`. The server is doing this, so it is **the server's localhost**. To the database, the guest seems to come from inside the server."}, {"title": "connected", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The way is open", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "database app", "tone": "blue", "size": 18}, {"id": "db", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "database 5432", "tone": "blue", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "ciphertext", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 114, "y": 186, "x2": 114, "y2": 149, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 526, "y": 148, "x2": 526, "y2": 185, "tone": "blue"}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "blue", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "← server 22 (encrypted)", "tone": "blue", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "SELECT 1 ↔ answer", "size": 18}], "note": "Questions and answers now use the same way. Seen from outside, it is ==one connection to port 22== from beginning to end. Start a second app and it just gets another lane inside this connection."}]}
```
:::

On the left is your laptop, on the right the server. Below left are the doors open right now, and below right is the envelope on its way. All the firewall ever saw was one connection to port 22.

The `-G` option shows how ssh understood a command. It prints the settings and stops. It does not connect to the server.

```bash
ssh -G -F /dev/null -L 5433:localhost:5432 -R 8080:localhost:3000 -D 1080 \
  user@server.example.com | grep -E '^(local|remote|dynamic)forward'
```

Output

```text
dynamicforward 1080
localforward 5433 [localhost]:5432
remoteforward 8080 [localhost]:3000
```

### The other direction: showing your laptop to the outside

This time you want to show a friend the website you are building on your laptop. The door has to open on the server, so you use `-R`.

::: sketch
```json
{"caption": "ssh -R 8080:localhost:3000 user@server: the door opens on the server, and the way leads back to my laptop", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "start", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Start: a friend cannot reach my laptop", "tone": "red", "size": 21}, {"id": "lap", "type": "box", "x": 16, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "lapt", "type": "text", "x": 30, "y": 76, "label": "my laptop", "size": 19}, {"id": "srv", "type": "box", "x": 428, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "srvt", "type": "text", "x": 442, "y": 76, "label": "the server", "size": 19}, {"id": "w1", "type": "box", "x": 312, "y": 56, "w": 16, "h": 38, "tone": "mute", "fill": "hachure"}, {"id": "w2", "type": "box", "x": 312, "y": 152, "w": 16, "h": 116, "tone": "mute", "fill": "hachure"}, {"id": "wl", "type": "text", "x": 267.8, "y": 288, "label": "home router", "tone": "mute", "size": 18}, {"id": "dev", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "my site 3000", "size": 18}, {"id": "ss", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "SSH 22", "size": 18}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "a friend", "tone": "red", "size": 18}, {"id": "try", "type": "arrow", "x": 440, "y": 352, "x2": 334, "y2": 236, "tone": "red"}, {"id": "x", "type": "text", "x": 346, "y": 222, "label": "✕", "tone": "red", "size": 24}, {"id": "dh", "type": "text", "x": 20, "y": 326, "label": "open doors (ports)", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 20, "y": 358, "label": "laptop 127.0.0.1:3000 (me)", "size": 18}, {"id": "d1", "type": "text", "x": 20, "y": 390, "label": "server 22 (anyone)", "size": 18}], "note": "You want to show a friend far away the website you are building on your laptop. But **the home router blocks** connections that start outside. The site also listens only inside the laptop."}, {"title": "dialing out", "remove": ["try", "x"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The laptop dials out first", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "a friend", "size": 18}, {"id": "sl", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "ssh", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "SSH", "tone": "red", "fill": "hachure", "size": 18}], "note": "Run `ssh -R 8080:localhost:3000 user@server`. Again **the laptop goes first** and connects to port 22 on the server. The connection leaves from inside, so the router lets it through.", "guess": {"ask": "On which computer will door 8080 open?", "choices": ["my laptop", "the server"], "answer": ["the server"]}}, {"title": "server port 8080", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "This time the door is on the server", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "ssh", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "SSH", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "port 8080", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "server 127.0.0.1:8080 (itself)", "tone": "red", "size": 18}], "note": "This time the door opens on ==the server==. SSH on the server listens on port 8080. Compared with `-L`, the door has moved to the other computer.", "guess": {"ask": "Can the friend enter port 8080 on the server now?", "choices": ["yes", "not yet"], "answer": ["not yet"]}}, {"title": "server only", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "But the friend is still outside", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "a friend", "tone": "red", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "port 8080", "size": 18}, {"id": "up", "type": "arrow", "x": 526, "y": 338, "x2": 526, "y2": 274, "tone": "red"}, {"id": "x", "type": "text", "x": 540, "y": 300, "label": "✕", "tone": "red", "size": 24}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "server 127.0.0.1:8080 (itself)", "size": 18}], "note": "By default an SSH server opens this door on `127.0.0.1` only. So for now **only the server itself** can use port 8080. The friend is stopped."}, {"title": "a wider door", "remove": ["up", "x"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The server's admin widens the door", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "a friend", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "port 8080", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "server 0.0.0.0:8080 (anyone)", "tone": "red", "size": 18}], "note": "The server's admin changes `GatewayPorts` in the SSH server's settings and allows port 8080 in the firewall. Connect again with `-R 0.0.0.0:8080:localhost:3000`, and the door is open to ==anyone==.", "guess": {"ask": "Whose localhost is localhost:3000 this time?", "choices": ["my laptop's", "the server's", "the friend's"], "answer": ["my laptop's"]}}, {"title": "connected", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The friend sees my page", "tone": "red", "size": 21}, {"id": "dev", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "my site 3000", "tone": "blue", "size": 18}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "a friend", "tone": "blue", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "ciphertext", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "port 8080", "size": 18}, {"id": "up", "type": "arrow", "x": 526, "y": 338, "x2": 526, "y2": 238, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 526, "y": 186, "x2": 526, "y2": 149, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 114, "y": 148, "x2": 114, "y2": 185, "tone": "blue"}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "server 0.0.0.0:8080 (anyone)", "size": 18}], "note": "When the friend comes in at port 8080 on the server, the connection rides the tunnel back. The one that finally dials `localhost:3000` is the laptop. So this time it is ==the laptop's localhost==."}]}
```
:::

With both `-L` and `-R`, **your laptop is the one that connects first**. What changes is the computer on which the door opens.

### Which one do you need?

| Option | Where the door opens | Who makes the last connection | Use it when |
|---|---|---|---|
| `-L` | my computer | the server | you want your own app to see a database inside |
| `-R` | the server | my computer | you want to show a website on your computer to someone outside |
| `-D` | my computer | the server | you want to browse several inside websites |
| `-J` | nowhere | the jump host | you log in to an inner server by way of a jump host |

The database may also sit on another computer. With `-L 5433:db.internal:5432`, the server connects to the computer `db.internal` for you. That is the usual shape for a database in a [private subnet](/wiki/infra/vpc-subnet). If you want the tunnel but no login screen, add `-N`.

::: fold
**Build a tiny tunnel in Python**

This copies only the shape of SSH's envelope: kind, channel number, length, content. Real SSH encrypts the whole envelope. We left that out so that you can see inside. Everything runs within your own computer.

```python
import socket, struct, threading

def door():                                   # a door open on 127.0.0.1 only
    return socket.create_server(("127.0.0.1", 0))

def exactly(s, n):                            # wait until all n bytes are here
    data = b""
    while len(data) < n:
        data += s.recv(n - len(data))
    return data

def seal(kind, channel, data):                # envelope: 1 byte kind, 4 bytes channel, 4 bytes length, content
    return struct.pack(">BII", kind, channel, len(data)) + data

def unseal(s):
    kind, channel, size = struct.unpack(">BII", exactly(s, 9))
    return kind, channel, exactly(s, size)

OPEN, DATA = 90, 94                           # the numbers SSH uses (RFC 4254)
db, ssh, laptop = door(), door(), door()      # play the server's 5432, the server's 22, the laptop's 5433
seen = {"ssh": 0, "db": 0}

def database():
    while True:
        conn, who = db.accept()
        seen["db"] += 1
        conn.sendall(b"answer to " + conn.recv(100) + b", caller " + who[0].encode())

def server_end():
    outer, _ = ssh.accept()
    seen["ssh"] += 1
    inner = {}
    while True:
        kind, channel, data = unseal(outer)
        if kind == OPEN:                      # "open the database for me": the server itself connects
            inner[channel] = socket.create_connection(db.getsockname())
        else:
            inner[channel].sendall(data)
            outer.sendall(seal(DATA, channel, inner[channel].recv(100)))

for job in (database, server_end):
    threading.Thread(target=job, daemon=True).start()

tunnel = socket.create_connection(ssh.getsockname())       # the only connection on the outside
for channel, question in enumerate([b"SELECT 1", b"SELECT 2"]):
    app = socket.create_connection(laptop.getsockname())   # the app knows only the laptop's door
    inside, _ = laptop.accept()
    tunnel.sendall(seal(OPEN, channel, b"localhost:5432"))
    app.sendall(question)
    envelope = seal(DATA, channel, inside.recv(100))
    print("envelope", channel, ":", envelope[:9].hex(" "), "|", envelope[9:].decode())
    tunnel.sendall(envelope)
    inside.sendall(unseal(tunnel)[2])
    print("the app received:", app.recv(100).decode())
print("connections to the server's 22:", seen["ssh"], "· to the database:", seen["db"])
```

Output

```text
envelope 0 : 5e 00 00 00 00 00 00 00 08 | SELECT 1
the app received: answer to SELECT 1, caller 127.0.0.1
envelope 1 : 5e 00 00 00 01 00 00 00 08 | SELECT 2
the app received: answer to SELECT 2, caller 127.0.0.1
connections to the server's 22: 1 · to the database: 2
```

The first byte, `5e`, is 94 and means "data inside". The next four bytes are the channel number, and the four after that are the length, 8. There was 1 connection on the outside, and 2 went through inside it.
:::

## Why it works

1. **The firewall reads the outer envelope.** All it says is "to port 22 on the server". The inside is encrypted, so the firewall cannot tell that there is a request for the database.
2. **The app needs no change.** All it wants is a [TCP connection](/wiki/cs/tcp-handshake). It does not know whether a database or ssh picked up.
3. **The request names its destination.** The laptop's ssh sends the words "connect me to this address and this port" to the server as they are. The server is the one that reads them and connects. That is why `localhost` means the server.
4. **The server makes the last connection itself.** To the database, the guest seems to come from inside the server. So even a database that accepts only its own machine lets it in.
5. **The receiving side may say no.** The server's admin can forbid forwarding with `AllowTcpForwarding`, or list the allowed destinations with `PermitOpen`.

::: why
If you mix up `-L` and `-R`, ask two things. Where does the door open? Then the address after it is read by **the other computer**. L (local) puts the door on your side, R (remote) on the far side.
:::

## Where it breaks

- **The encryption covers only the way between the two SSH ends.** SSH does not protect the last stretch from the server to the database. On the same computer that hardly matters. If the database is on another computer, that stretch needs its own protection.
- **A `-R` door is for the server alone by default.** To let people in from outside, the server's `GatewayPorts` setting has to allow it. The default is `no`. Once it is open, it really is open to anyone, so open it only while you are showing something and close it right after.
- **`-L 0.0.0.0:5433:…` opens the door wide.** `0.0.0.0` means listening on every address. Someone on the same Wi-Fi could reach the database by way of your laptop. If you leave that first address out, the door is for you alone.
- **The port may be taken.** If your laptop runs a database of its own, 5432 is already in use. That is why the example uses 5433. When ssh cannot open the door, it still goes on with the login by default. To make it stop instead, add `-o ExitOnForwardFailure=yes`.
- **A quiet tunnel can be cut.** Devices in between, such as home routers, sometimes forget a connection that has been silent for long. With `-o ServerAliveInterval=60`, ssh asks "are you there?" whenever nothing has come from the server for 60 seconds. The default, 0, means it never asks.
- **Do not open a tunnel into a company network without permission.** You would be opening a way the firewall was meant to close, and that can break the rules. Ask whoever is in charge first.

## Compared with

SSH is not the only place where you find tunnels. Two questions sort them out: what is carried inside what, and who connects first?

| Name | What is inside | The outer envelope | Who connects first |
|---|---|---|---|
| SSH forwarding | TCP connections to the ports you chose | an SSH connection | my computer |
| VPN (such as WireGuard) | whole IP packets | encrypted UDP packets | the side that knows the other's address |
| HTTP CONNECT | one TCP connection (usually HTTPS) | the connection to a proxy | the browser |
| Cloudflare Tunnel | requests from visitors | a connection the server opened | my server |

- **A virtual private network (VPN)** joins the computer's whole network and not just one port. You do not have to write an option for each address. WireGuard's documentation says it does not support tunneling over TCP, because TCP inside TCP performs terribly. So its outer envelope is UDP.
- **HTTP CONNECT** takes you through a company proxy to an HTTPS site. The browser asks "connect me to this address", and from then on the proxy only passes the bytes along. CONNECT does not encrypt anything. The [TLS](/wiki/cs/https-tls) inside does.
- **[Cloudflare](/wiki/infra/cloudflare) Tunnel** resembles `-R` in its direction. The server connects outward and keeps that connection, so it does not need a single door open to the outside.

:::: compare
::: col
**Opening 5432 to the world**

It is easy to set up. But anyone can knock on the database's door, and the database password is the last wall.
:::
::: col
**Going through an SSH tunnel**

The only door you can see from outside is 22. You have to log in with SSH before you even stand at the database's door. After that, the database still asks for its own password.
:::
::::

## Check yourself

::: check
You run `ssh -L 9000:localhost:80 user@server.example.com`. Which computer opens which new door, and who connects to port 80?

Door 9000 opens on your laptop. The server connects to port 80, and `localhost` here means the server itself. Open `localhost:9000` in the laptop's browser and you see what the server has on port 80.
:::

::: check
You ran `ssh -R 8080:localhost:3000 user@server.example.com`, but your friend cannot get in at `server.example.com:8080`. Where do you look first?

The door probably opened on the server's `127.0.0.1` only, because that is the default. Check the server's `GatewayPorts` setting, and whether the firewall allows port 8080.
:::

::: check
"I used a tunnel, so everything from my app to the database is encrypted." Is that right?

No. The encryption runs from ssh on the laptop to SSH on the server. SSH does not protect the last stretch from the server to the database.
:::

::: check
Draw it without looking: laptop, firewall, server, database. Then connect them with the three connections of a `-L` tunnel.

① app → port 5433 on the laptop, ② ssh on the laptop → port 22 on the server (encrypted, and the only one that passes the firewall), ③ server → port 5432 on the server. A question goes in at ①, rides in the envelope of ②, and comes out at ③.
:::
