---
{
  "title": "터널링: 연결 안에 연결 넣기",
  "titleEn": "Tunneling · SSH Port Forwarding",
  "summary": "이미 열린 SSH 연결 하나 안에 다른 연결을 담아 보내요. 문이 어느 컴퓨터에 열리는지만 알면 명령이 읽혀요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","ssh","tunnel","port-forwarding"],
  "links": [
    {"to":"cs/ip-port-cidr","kind":"builds_on","reason":"포트 포워딩은 한 컴퓨터의 포트로 온 연결을 다른 컴퓨터의 포트로 이어 주는 일이에요. 주소와 포트가 무엇을 가리키는지 알아야 명령의 숫자가 읽혀요."},
    {"to":"cs/network-layers","kind":"builds_on","reason":"계층 모델의 캡슐화는 아래층 봉투에 위층 데이터를 넣는 일이에요. 터널링은 그 봉투 안에 또 다른 연결을 통째로 넣는, 같은 생각의 응용이에요."},
    {"to":"cs/https-tls","kind":"contrasts","reason":"TLS와 SSH는 둘 다 연결을 암호로 잠가요. HTTPS의 TLS는 보통 앱 하나의 연결을 지키고, SSH 터널은 한 연결 안에 여러 앱의 연결을 함께 실어 날라요."},
    {"to":"infra/vpc-subnet","kind":"applies","reason":"프라이빗 서브넷의 데이터베이스는 밖에서 바로 닿을 수 없어요. 그 안의 서버까지 SSH로 간 뒤 터널로 데이터베이스에 닿는 것이 흔한 방법이에요."},
    {"to":"infra/security-group-ip","kind":"related","reason":"보안 그룹은 들어오는 연결을 포트와 주소로 걸러요. SSH 터널을 쓰면 데이터베이스 포트를 열지 않고 22번만 허락한 채로 일할 수 있어요."},
    {"to":"infra/cloudflare","kind":"related","reason":"Cloudflare Tunnel은 내 서버가 먼저 밖으로 연결을 걸고, 손님의 요청이 그 연결을 타고 들어오게 해요. SSH의 원격 포워딩과 방향이 같아요."}
  ],
  "sources": [
    {"title":"ssh(1): -L, -R, -D, -J, -N, -G","url":"https://man.openbsd.org/ssh.1","publisher":"OpenBSD","kind":"official","accessed":"2026-12-31"},
    {"title":"ssh_config(5): GatewayPorts, ExitOnForwardFailure, ServerAliveInterval, ProxyJump","url":"https://man.openbsd.org/ssh_config.5","publisher":"OpenBSD","kind":"official","accessed":"2026-12-31"},
    {"title":"sshd_config(5): GatewayPorts, AllowTcpForwarding, PermitOpen","url":"https://man.openbsd.org/sshd_config.5","publisher":"OpenBSD","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 4251 The Secure Shell (SSH) Protocol Architecture, §1","url":"https://www.rfc-editor.org/rfc/rfc4251","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 4254 The Secure Shell (SSH) Connection Protocol, §5 Channel Mechanism, §7 TCP/IP Port Forwarding","url":"https://www.rfc-editor.org/rfc/rfc4254","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 9110 HTTP Semantics, §3.7 Intermediaries, §9.3.6 CONNECT","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 5382 NAT Behavioral Requirements for TCP, §5 (idle timeout)","url":"https://www.rfc-editor.org/rfc/rfc5382","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"PostgreSQL Documentation: Secure TCP/IP Connections with SSH Tunnels","url":"https://www.postgresql.org/docs/current/ssh-tunnels.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-31"},
    {"title":"PostgreSQL Documentation: Connections and Authentication (listen_addresses, port)","url":"https://www.postgresql.org/docs/current/runtime-config-connection.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-31"},
    {"title":"WireGuard: Conceptual Overview","url":"https://www.wireguard.com/","publisher":"WireGuard","kind":"official","accessed":"2026-12-31"},
    {"title":"WireGuard: Known Limitations (TCP Mode)","url":"https://www.wireguard.com/known-limitations/","publisher":"WireGuard","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare Tunnel","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

서버에 있는 데이터베이스(DB)를 내 노트북의 프로그램으로 들여다보고 싶어요. 그런데 연결이 안 돼요. DB는 서버 안에서 오는 연결만 받고, 방화벽은 22번 포트만 들여보내거든요. 22번은 서버에 로그인할 때 쓰는 SSH의 문이에요.

그럼 DB의 문인 5432번을 세상에 열면 될까요? 그러면 나도 들어가지만, 온 세상이 그 문을 두드릴 수 있어요. 비밀번호를 하나씩 넣어 보는 프로그램도 찾아와요.

다른 길이 있어요. **이미 열려 있는 22번 연결 안에, DB로 가는 연결을 담아 보내면 돼요.** 이게 터널링이에요.

## 이름부터 알고 가요

- **터널(Tunnel)**: 한 연결 안에 다른 연결을 담아 나르는 길이에요. 양쪽 끝에 담고 꺼내는 프로그램이 있어요.
- **캡슐화(Encapsulation)**: 데이터를 다른 봉투에 넣어 보내는 일이에요. [계층 모델](/wiki/cs/network-layers)에서도 봤어요.
- **SSH(Secure Shell)**: 멀리 있는 컴퓨터에 안전하게 로그인하는 약속이에요. 서버가 진짜인지 [공개키](/wiki/cs/public-key-signature)로 확인하고, 오가는 내용을 모두 암호로 잠가요. 보통 22번 포트를 써요.
- **채널(Channel)**: SSH 연결 하나를 여러 칸으로 나눈 거예요. 칸마다 번호가 있어서, 로그인 화면과 터널이 한 연결을 같이 써요.
- **루프백(Loopback)**: 컴퓨터가 자기 자신을 부르는 주소예요. `127.0.0.1` 또는 `localhost` 이름으로 적어요. 어느 컴퓨터에서 부르느냐에 따라 가리키는 컴퓨터가 달라져요.
- **포트 포워딩(Port Forwarding)**: 한쪽 포트로 온 연결을 다른 쪽 주소로 이어 주는 일이에요. SSH에는 세 가지가 있어요.
  - **로컬(Local, `-L`)**: 문이 내 컴퓨터에 열려요.
  - **원격(Remote, `-R`)**: 문이 서버에 열려요.
  - **동적(Dynamic, `-D`)**: 문은 내 컴퓨터에 열리고, 갈 곳은 앱이 그때그때 말해요. 이때 쓰는 말이 SOCKS라는 약속이에요.
- **점프 서버(Jump Host)**: 안쪽 서버로 가려고 먼저 들르는 서버예요. 배스천(Bastion)이라고도 해요. 명령에는 `-J` 옵션으로 적어요.

비유하면 **회사 우편 봉투 안에 다른 편지를 넣는 일**이에요. 우체부는 겉봉투의 주소만 봐요. 회사에 도착하면 담당자가 봉투를 열고, 안에 든 편지를 옆자리에 전해 줘요.

## 처음엔 이렇게 생겼어요

이름과 주소는 모두 지어냈어요.

- 서버 `server.example.com`: SSH는 22번에서 누구의 연결이든 기다려요. DB는 `127.0.0.1:5432` 주소에서 서버 자신의 연결만 기다려요.
- 방화벽: 22번으로 가는 연결만 들여보내요.
- 내 노트북: DB를 보는 앱이 있어요. 열어 둔 문은 없어요.

여기서 이 명령을 실행해요.

```bash
ssh -L 5433:localhost:5432 user@server.example.com
```

한 조각씩 읽으면 이래요.

| 조각 | 뜻 | 어느 컴퓨터의 일 |
|---|---|---|
| `-L` | 문을 내 쪽에 열어 줘 | |
| `5433` | 새로 열 문의 번호 | 내 노트북 |
| `localhost` | 마지막에 연결할 컴퓨터 | **서버**가 부르는 이름 |
| `5432` | 마지막에 연결할 문의 번호 | 서버가 연결할 곳 |
| `user@server.example.com` | 로그인할 서버 | |

## 한 칸씩 따라가 봐요

규칙은 하나예요. **문은 한쪽 끝에 열리고, 뒤에 적은 주소로는 반대쪽 끝이 연결해요.**

::: sketch
```json
{"caption": "ssh -L 5433:localhost:5432 user@server: 어느 컴퓨터가 어떤 문을 열고, 무엇이 무엇 안에 담겨 가나", "kind": "frames", "width": 640, "height": 480, "frames": [{"title": "처음", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "처음: DB는 서버 안에서만 들려요", "tone": "red", "size": 21}, {"id": "lap", "type": "box", "x": 16, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "lapt", "type": "text", "x": 30, "y": 76, "label": "내 노트북", "size": 19}, {"id": "srv", "type": "box", "x": 428, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "srvt", "type": "text", "x": 442, "y": 76, "label": "서버", "size": 19}, {"id": "w1", "type": "box", "x": 312, "y": 56, "w": 16, "h": 126, "tone": "mute", "fill": "hachure"}, {"id": "w2", "type": "box", "x": 312, "y": 240, "w": 16, "h": 28, "tone": "mute", "fill": "hachure"}, {"id": "wl", "type": "text", "x": 258.2, "y": 288, "label": "방화벽: 22번만", "tone": "mute", "size": 18}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "DB 앱", "size": 18}, {"id": "db", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "DB 5432번", "size": 18}, {"id": "ss", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "SSH 22번", "size": 18}, {"id": "dh", "type": "text", "x": 20, "y": 326, "label": "열려 있는 문(포트)", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 20, "y": 358, "label": "서버 22 (누구나)", "size": 18}, {"id": "d1", "type": "text", "x": 20, "y": 390, "label": "서버 127.0.0.1:5432 (서버만)", "size": 18}, {"id": "sep", "type": "line", "x": 336, "y": 318, "x2": 336, "y2": 462, "tone": "mute"}, {"id": "eh", "type": "text", "x": 346, "y": 326, "label": "지금 오가는 것", "tone": "mute", "size": 18}, {"id": "en", "type": "text", "x": 346, "y": 368, "label": "아직 없어요", "tone": "mute", "size": 18}], "note": "데이터베이스(DB)는 서버의 `127.0.0.1:5432` 주소에서만 기다려요. 이 주소는 **그 컴퓨터 자신**만 부를 수 있어요. 방화벽은 22번 문으로 가는 연결만 들여보내요.", "guess": {"ask": "노트북에서 서버의 5432번에 바로 연결하면?", "choices": ["연결돼요", "막혀요"], "answer": ["막혀요"]}}, {"title": "막힌 길", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "바로 연결하면 막혀요", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "DB 앱", "tone": "red", "size": 18}, {"id": "try", "type": "arrow", "x": 200, "y": 123, "x2": 308, "y2": 123, "tone": "red"}, {"id": "x", "type": "text", "x": 336, "y": 123, "label": "✕", "tone": "red", "size": 24}], "note": "노트북에서 서버의 5432번으로 바로 가면 **방화벽이 막아요**. 방화벽이 없어도 안 돼요. DB가 서버 밖에서 오는 연결은 듣고 있지 않거든요."}, {"title": "SSH 연결", "remove": ["try", "x", "en"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "서버에 ssh로 로그인해요", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "DB 앱", "size": 18}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH 연결", "tone": "red", "fill": "hachure", "size": 18}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "red", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "→ 서버 22번 (암호문)", "tone": "red", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "로그인", "size": 18}], "note": "`ssh -L 5433:localhost:5432 user@server` 명령을 실행해요. 먼저 **노트북이 서버의 22번**으로 연결하고 로그인해요. 방화벽이 허락한 길이에요. 이 연결 안의 내용은 모두 암호로 잠겨요.", "guess": {"ask": "5433번 문은 어느 컴퓨터에 열릴까요?", "choices": ["내 노트북", "서버", "둘 다"], "answer": ["내 노트북"]}}, {"title": "5433번 문", "remove": ["eo", "eot", "ei"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "노트북에 5433번 문이 열려요", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh 5433번", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH 연결", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "노트북 127.0.0.1:5433 (나만)", "tone": "red", "size": 18}, {"id": "en", "type": "text", "x": 346, "y": 368, "label": "아직 없어요", "tone": "mute", "size": 18}], "note": "로그인이 끝나면 노트북의 ssh 프로그램이 ==노트북의 5433번==에서 기다리기 시작해요. 서버에 새로 열린 문은 없어요. 이 문도 노트북 자신만 쓸 수 있어요."}, {"title": "앱의 연결", "remove": ["en"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "앱은 노트북의 문을 두드려요", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "ssh 5433번", "size": 18}, {"id": "a1", "type": "arrow", "x": 114, "y": 148, "x2": 114, "y2": 185, "tone": "red"}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "노트북 127.0.0.1:5433 (나만)", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "연결: localhost:5433", "tone": "red", "size": 18}], "note": "앱에는 `localhost:5433` 주소를 적어요. 앱은 자기 컴퓨터 안의 문에 연결할 뿐이에요. **터널이 있다는 걸 앱은 몰라요**.", "guess": {"ask": "길에서 엿보는 사람에게는 무엇이 보일까요?", "choices": ["5432번과 질문", "22번과 암호문", "5433번과 암호문"], "answer": ["22번과 암호문"]}}, {"title": "봉투", "remove": ["a1"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "부탁이 봉투에 담겨 건너가요", "tone": "red", "size": 21}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "암호문", "tone": "red", "fill": "hachure", "size": 18}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "red", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "→ 서버 22번 (암호문)", "tone": "red", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "부탁: localhost:5432", "size": 18}], "note": "노트북의 ssh가 부탁을 봉투에 넣어 보내요. 안쪽 부탁은 '`localhost:5432` 주소로 이어 줘'예요. 길에서 엿보는 사람에게는 ==서버 22번으로 가는 암호문==만 보여요.", "guess": {"ask": "봉투 속 localhost:5432는 누구의 localhost일까요?", "choices": ["내 노트북", "서버"], "answer": ["서버"]}}, {"title": "서버의 localhost", "remove": ["eo", "eot"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "서버가 봉투를 열고 DB에 연결해요", "tone": "red", "size": 21}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "SSH 연결", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a2", "type": "arrow", "x": 526, "y": 186, "x2": 526, "y2": 149, "tone": "red"}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "연결: localhost:5432", "tone": "red", "size": 18}], "note": "서버의 SSH가 봉투를 열고 `localhost:5432` 주소에 연결해요. 이 일을 하는 건 서버니까 **서버의 localhost**예요. DB가 보기에는 서버 안에서 온 손님이에요."}, {"title": "이어진 길", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "길이 이어졌어요", "tone": "red", "size": 21}, {"id": "app", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "DB 앱", "tone": "blue", "size": 18}, {"id": "db", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "DB 5432번", "tone": "blue", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 194, "w": 244, "h": 34, "label": "암호문", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 114, "y": 186, "x2": 114, "y2": 149, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 526, "y": 148, "x2": 526, "y2": 185, "tone": "blue"}, {"id": "eo", "type": "box", "x": 346, "y": 344, "w": 286, "h": 116, "tone": "blue", "fill": "hachure"}, {"id": "eot", "type": "text", "x": 358, "y": 368, "label": "← 서버 22번 (암호문)", "tone": "blue", "size": 18}, {"id": "ei", "type": "box", "x": 353, "y": 394, "w": 272, "h": 50, "label": "SELECT 1 ↔ 답", "size": 18}], "note": "이제 질문과 답이 같은 길로 오가요. 바깥에서 보면 처음부터 끝까지 ==22번 연결 하나==예요. 앱을 하나 더 켜도 이 연결 안에 새 칸이 하나 더 생길 뿐이에요."}]}
```
:::

왼쪽이 내 노트북, 오른쪽이 서버예요. 아래 왼쪽은 지금 열려 있는 문, 아래 오른쪽은 오가는 봉투예요. 방화벽이 본 건 22번 연결 하나뿐이에요.

ssh 프로그램이 이 명령을 어떻게 읽었는지는 `-G` 옵션으로 볼 수 있어요. 설정만 찍고 끝나요. 서버에 연결하지는 않아요.

```bash
ssh -G -F /dev/null -L 5433:localhost:5432 -R 8080:localhost:3000 -D 1080 \
  user@server.example.com | grep -E '^(local|remote|dynamic)forward'
```

실행 결과

```text
dynamicforward 1080
localforward 5433 [localhost]:5432
remoteforward 8080 [localhost]:3000
```

### 방향을 돌리면: 내 노트북을 밖에 보여 주기

이번에는 내 노트북에서 만드는 웹사이트를 친구에게 보여 줄 차례예요. 문을 서버에 열어야 하니 `-R` 옵션을 써요.

::: sketch
```json
{"caption": "ssh -R 8080:localhost:3000 user@server: 문은 서버에 열리고, 연결은 내 노트북으로 돌아와요", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "처음", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "처음: 친구는 내 노트북에 못 와요", "tone": "red", "size": 21}, {"id": "lap", "type": "box", "x": 16, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "lapt", "type": "text", "x": 30, "y": 76, "label": "내 노트북", "size": 19}, {"id": "srv", "type": "box", "x": 428, "y": 52, "w": 196, "h": 216, "tone": "mute"}, {"id": "srvt", "type": "text", "x": 442, "y": 76, "label": "서버", "size": 19}, {"id": "w1", "type": "box", "x": 312, "y": 56, "w": 16, "h": 38, "tone": "mute", "fill": "hachure"}, {"id": "w2", "type": "box", "x": 312, "y": 152, "w": 16, "h": 116, "tone": "mute", "fill": "hachure"}, {"id": "wl", "type": "text", "x": 293, "y": 288, "label": "공유기", "tone": "mute", "size": 18}, {"id": "dev", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "웹사이트 3000번", "size": 18}, {"id": "ss", "type": "box", "x": 442, "y": 100, "w": 168, "h": 46, "label": "SSH 22번", "size": 18}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "친구 브라우저", "tone": "red", "size": 18}, {"id": "try", "type": "arrow", "x": 440, "y": 352, "x2": 334, "y2": 236, "tone": "red"}, {"id": "x", "type": "text", "x": 346, "y": 222, "label": "✕", "tone": "red", "size": 24}, {"id": "dh", "type": "text", "x": 20, "y": 326, "label": "열려 있는 문(포트)", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 20, "y": 358, "label": "노트북 127.0.0.1:3000 (나만)", "size": 18}, {"id": "d1", "type": "text", "x": 20, "y": 390, "label": "서버 22 (누구나)", "size": 18}], "note": "내 노트북에서 만드는 중인 웹사이트를 멀리 있는 친구에게 보여 주고 싶어요. 그런데 밖에서 먼저 거는 연결은 **집 공유기가 막아요**. 웹사이트도 노트북 안에서만 들려요."}, {"title": "밖으로 거는 연결", "remove": ["try", "x"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "노트북이 먼저 밖으로 연결해요", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "친구 브라우저", "size": 18}, {"id": "sl", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "ssh", "tone": "red", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "SSH 연결", "tone": "red", "fill": "hachure", "size": 18}], "note": "`ssh -R 8080:localhost:3000 user@server` 명령을 실행해요. 이번에도 **노트북이 먼저** 서버의 22번으로 연결해요. 안에서 나가는 연결이라 공유기가 막지 않아요.", "guess": {"ask": "8080번 문은 어느 컴퓨터에 열릴까요?", "choices": ["내 노트북", "서버"], "answer": ["서버"]}}, {"title": "서버의 8080번", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "이번엔 서버에 문이 열려요", "tone": "red", "size": 21}, {"id": "sl", "type": "box", "x": 30, "y": 100, "w": 168, "h": 46, "label": "ssh", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "SSH 연결", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "8080번", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "서버 127.0.0.1:8080 (서버만)", "tone": "red", "size": 18}], "note": "이번에 문을 여는 쪽은 ==서버==예요. 서버의 SSH가 8080번에서 기다려요. `-L` 옵션과 견주면 문이 열리는 컴퓨터가 바뀌었어요.", "guess": {"ask": "지금 친구가 서버의 8080번에 들어올 수 있을까요?", "choices": ["들어와요", "아직 못 들어와요"], "answer": ["아직 못 들어와요"]}}, {"title": "아직 서버만", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "그런데 친구는 아직 못 들어와요", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "친구 브라우저", "tone": "red", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "8080번", "size": 18}, {"id": "up", "type": "arrow", "x": 526, "y": 338, "x2": 526, "y2": 274, "tone": "red"}, {"id": "x", "type": "text", "x": 540, "y": 300, "label": "✕", "tone": "red", "size": 24}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "서버 127.0.0.1:8080 (서버만)", "size": 18}], "note": "SSH 서버는 기본으로 이 문을 `127.0.0.1` 주소에만 열어요. 그래서 지금은 **서버 자신만** 8080번을 쓸 수 있어요. 친구는 막혀요."}, {"title": "문 넓히기", "remove": ["up", "x"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "서버 관리자가 문을 넓혀요", "tone": "red", "size": 21}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "친구 브라우저", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "8080번", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "서버 0.0.0.0:8080 (누구나)", "tone": "red", "size": 18}], "note": "서버 관리자가 SSH 서버 설정의 `GatewayPorts` 값을 바꾸고 방화벽에서 8080번을 허락해요. 그 뒤 `-R 0.0.0.0:8080:localhost:3000` 옵션으로 다시 연결하면 ==누구나== 들어올 수 있는 문이 돼요.", "guess": {"ask": "이번 localhost:3000은 누구의 localhost일까요?", "choices": ["내 노트북", "서버", "친구"], "answer": ["내 노트북"]}}, {"title": "이어진 길", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "친구가 내 화면을 봐요", "tone": "red", "size": 21}, {"id": "dev", "type": "box", "x": 30, "y": 188, "w": 168, "h": 46, "label": "웹사이트 3000번", "tone": "blue", "size": 18}, {"id": "fr", "type": "box", "x": 442, "y": 340, "w": 168, "h": 46, "label": "친구 브라우저", "tone": "blue", "size": 18}, {"id": "tun", "type": "box", "x": 198, "y": 106, "w": 244, "h": 34, "label": "암호문", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p80", "type": "box", "x": 442, "y": 188, "w": 168, "h": 46, "label": "8080번", "size": 18}, {"id": "up", "type": "arrow", "x": 526, "y": 338, "x2": 526, "y2": 238, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 526, "y": 186, "x2": 526, "y2": 149, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 114, "y": 148, "x2": 114, "y2": 185, "tone": "blue"}, {"id": "d2", "type": "text", "x": 20, "y": 422, "label": "서버 0.0.0.0:8080 (누구나)", "size": 18}], "note": "친구가 서버의 8080번으로 들어오면, 연결이 터널을 거꾸로 타고 와요. 마지막에 `localhost:3000` 주소로 연결하는 건 노트북이에요. 그래서 이번에는 ==노트북의 localhost==예요."}]}
```
:::

두 옵션 모두 **먼저 연결을 건 쪽은 내 노트북**이에요. 달라진 건 문이 열리는 컴퓨터예요.

### 어떤 걸 쓸까

| 옵션 | 문이 열리는 곳 | 마지막 연결을 거는 쪽 | 이럴 때 써요 |
|---|---|---|---|
| `-L` | 내 컴퓨터 | 서버 | 서버 안쪽의 DB를 내 앱으로 볼 때 |
| `-R` | 서버 | 내 컴퓨터 | 내 컴퓨터의 웹사이트를 밖에 보여 줄 때 |
| `-D` | 내 컴퓨터 | 서버 | 안쪽 웹사이트 여러 곳을 브라우저로 볼 때 |
| `-J` | 열리지 않아요 | 점프 서버 | 점프 서버를 거쳐 안쪽 서버에 로그인할 때 |

DB가 다른 컴퓨터에 있어도 돼요. `-L 5433:db.internal:5432` 옵션을 쓰면, 서버가 `db.internal` 컴퓨터에 대신 연결해 줘요. [프라이빗 서브넷](/wiki/infra/vpc-subnet)에 있는 DB를 볼 때 흔한 모양이에요. 화면 로그인 없이 터널만 필요하면 `-N` 옵션을 같이 써요.

::: fold
**파이썬으로 작은 터널 만들어 보기**

SSH가 쓰는 봉투 모양(종류, 채널 번호, 길이, 내용)만 흉내 냈어요. 진짜 SSH는 이 봉투를 통째로 암호로 잠가요. 여기서는 안이 보이라고 암호를 뺐어요. 모두 내 컴퓨터 안에서만 돌아요.

```python
import socket, struct, threading

def door():                                   # 127.0.0.1에만 열리는 문
    return socket.create_server(("127.0.0.1", 0))

def exactly(s, n):                            # n바이트를 다 받을 때까지 기다려요
    data = b""
    while len(data) < n:
        data += s.recv(n - len(data))
    return data

def seal(kind, channel, data):                # 봉투: 종류 1바이트, 채널 4바이트, 길이 4바이트, 내용
    return struct.pack(">BII", kind, channel, len(data)) + data

def unseal(s):
    kind, channel, size = struct.unpack(">BII", exactly(s, 9))
    return kind, channel, exactly(s, size)

OPEN, DATA = 90, 94                           # SSH가 쓰는 번호예요(RFC 4254)
db, ssh, laptop = door(), door(), door()      # 서버의 5432, 서버의 22, 노트북의 5433 역할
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
        if kind == OPEN:                      # "DB로 이어 줘": 서버가 직접 연결해요
            inner[channel] = socket.create_connection(db.getsockname())
        else:
            inner[channel].sendall(data)
            outer.sendall(seal(DATA, channel, inner[channel].recv(100)))

for job in (database, server_end):
    threading.Thread(target=job, daemon=True).start()

tunnel = socket.create_connection(ssh.getsockname())       # 바깥 연결은 이거 하나예요
for channel, question in enumerate([b"SELECT 1", b"SELECT 2"]):
    app = socket.create_connection(laptop.getsockname())   # 앱은 노트북의 문만 알아요
    inside, _ = laptop.accept()
    tunnel.sendall(seal(OPEN, channel, b"localhost:5432"))
    app.sendall(question)
    envelope = seal(DATA, channel, inside.recv(100))
    print("봉투", channel, ":", envelope[:9].hex(" "), "|", envelope[9:].decode())
    tunnel.sendall(envelope)
    inside.sendall(unseal(tunnel)[2])
    print("앱이 받은 답:", app.recv(100).decode())
print("서버의 22번에 온 연결:", seen["ssh"], "· DB에 온 연결:", seen["db"])
```

실행 결과

```text
봉투 0 : 5e 00 00 00 00 00 00 00 08 | SELECT 1
앱이 받은 답: answer to SELECT 1, caller 127.0.0.1
봉투 1 : 5e 00 00 00 01 00 00 00 08 | SELECT 2
앱이 받은 답: answer to SELECT 2, caller 127.0.0.1
서버의 22번에 온 연결: 1 · DB에 온 연결: 2
```

맨 앞 `5e`는 94, 곧 "데이터가 들었어요"라는 뜻이에요. 다음 네 바이트가 채널 번호, 그다음 네 바이트가 길이 8이에요. 바깥 연결은 1개인데 안에는 2개가 지나갔어요.
:::

## 왜 이렇게 돼요?

1. **방화벽은 겉봉투를 봐요.** 겉에는 "서버 22번으로"라고만 적혀 있어요. 안은 암호라서 DB로 가는 부탁인지 알 수 없어요.
2. **앱은 바꿀 필요가 없어요.** 앱은 [TCP 연결](/wiki/cs/tcp-handshake) 하나만 있으면 돼요. 그 연결을 받아 주는 게 DB인지 ssh인지 앱은 몰라요.
3. **부탁에는 갈 곳이 적혀 있어요.** 노트북의 ssh는 "이 주소의 이 포트로 이어 줘"라는 글자를 그대로 서버에 보내요. 그 글자를 읽고 연결하는 건 서버예요. 그래서 `localhost` 이름이 서버를 가리켜요.
4. **마지막 연결은 서버가 새로 걸어요.** DB가 보기에는 서버 안에서 온 손님이에요. 서버 자신의 연결만 받는 DB도 그래서 받아 줘요.
5. **받는 쪽이 거절할 수 있어요.** 서버 관리자는 `AllowTcpForwarding` 설정으로 포워딩을 막거나, `PermitOpen` 설정으로 갈 수 있는 곳을 정해요.

::: why
두 옵션이 헷갈리면 두 가지만 물어보세요. 문은 어디에 열리나? 그럼 뒤의 주소는 **반대쪽 컴퓨터**가 읽는 거예요. L(Local)은 문이 내 쪽, R(Remote)은 문이 먼 쪽이에요.
:::

## 이럴 땐 조심해요

- **암호는 SSH 두 끝 사이에만 있어요.** 서버에서 DB까지의 마지막 구간은 SSH가 잠가 주지 않아요. DB가 같은 컴퓨터에 있으면 큰 문제가 아니지만, 다른 컴퓨터에 있으면 그 구간은 따로 지켜야 해요.
- **`-R` 문은 기본으로 서버 자신만 써요.** 밖에서 들어오게 하려면 서버의 `GatewayPorts` 설정이 허락해야 해요. 기본값은 "허락 안 함"(`no`)이에요. 열면 정말로 누구나 들어올 수 있으니, 보여 줄 때만 열고 바로 닫아요.
- **`-L 0.0.0.0:5433:…` 옵션은 문을 넓게 열어요.** `0.0.0.0` 주소는 모든 곳에서 오는 연결을 기다린다는 뜻이에요. 같은 와이파이에 있는 사람도 내 노트북을 거쳐 DB에 닿을 수 있어요. 앞의 주소를 안 적으면 기본은 나만 쓰는 문이에요.
- **포트가 이미 쓰이고 있을 수 있어요.** 내 노트북에도 DB가 있으면 5432번은 벌써 차 있어요. 그래서 예시에서 5433번을 썼어요. 문을 못 열어도 ssh는 기본으로 로그인은 그대로 이어 가요. 그때 멈추게 하려면 `-o ExitOnForwardFailure=yes` 옵션을 붙여요.
- **조용하면 끊길 수 있어요.** 공유기 같은 중간 장치는 오래 조용한 연결을 잊어버리기도 해요. `-o ServerAliveInterval=60` 옵션을 붙이면, 서버에서 60초 동안 아무것도 안 올 때 "거기 있어요?" 하고 물어봐요. 기본값 0은 묻지 않는다는 뜻이에요.
- **허락 없이 회사 네트워크로 터널을 열지 마세요.** 방화벽이 막으려던 길을 여는 일이라 규칙 위반이 될 수 있어요. 먼저 담당자에게 물어보세요.

## 비슷한 것과 견줘 봐요

터널은 SSH에만 있는 게 아니에요. "무엇을 무엇 안에 담나"와 "누가 먼저 연결을 거나"로 견주면 한눈에 보여요.

| 이름 | 안에 담기는 것 | 겉봉투 | 먼저 연결을 거는 쪽 |
|---|---|---|---|
| SSH 포워딩 | 고른 포트의 TCP 연결 | SSH 연결 | 내 컴퓨터 |
| VPN(예: WireGuard) | IP 패킷 통째로 | 암호로 잠근 UDP 패킷 | 상대 주소를 아는 쪽 |
| HTTP CONNECT | TCP 연결 하나(보통 HTTPS) | 프록시와 맺은 연결 | 브라우저 |
| Cloudflare Tunnel | 손님이 보낸 요청 | 서버가 걸어 둔 연결 | 내 서버 |

- **가상 사설망(Virtual Private Network, VPN)**: 포트 하나가 아니라 컴퓨터의 네트워크를 통째로 이어요. 그래서 주소마다 옵션을 적을 필요가 없어요. WireGuard는 겉봉투로 UDP를 써요. TCP 안에 TCP를 넣으면 성능이 아주 나빠서 지원하지 않는다고 문서에 적혀 있어요.
- **HTTP CONNECT**: 회사 프록시를 지나 HTTPS 사이트에 갈 때 써요. 브라우저가 "이 주소로 이어 줘"라고 부탁하면, 프록시는 그 뒤로 내용을 그대로 넘기기만 해요. 암호는 CONNECT가 아니라 안에 든 [TLS](/wiki/cs/https-tls)가 맡아요.
- **[Cloudflare](/wiki/infra/cloudflare) Tunnel**: `-R` 옵션과 방향이 닮았어요. 서버가 밖으로 연결을 걸어 두니, 들어오는 문을 하나도 안 열어도 돼요.

:::: compare
::: col
**5432번을 세상에 열기**

설정은 쉬워요. 하지만 누구나 DB의 문을 두드릴 수 있어요. DB의 비밀번호가 마지막 벽이에요.
:::
::: col
**SSH 터널로 가기**

밖에 보이는 문은 22번뿐이에요. 먼저 SSH에 로그인해야 DB의 문 앞까지 갈 수 있어요. DB의 비밀번호는 그다음에 또 물어봐요.
:::
::::

## 스스로 확인해 봐요

::: check
`ssh -L 9000:localhost:80 user@server.example.com` 명령을 실행했어요. 어느 컴퓨터의 몇 번 문이 새로 열리고, 80번에는 누가 연결할까요?

내 노트북의 9000번이 열려요. 80번에는 서버가 연결하고, 여기서 `localhost` 이름은 서버 자신이에요. 노트북 브라우저에서 `localhost:9000` 주소를 열면 서버의 80번이 보여요.
:::

::: check
`ssh -R 8080:localhost:3000 user@server.example.com` 명령을 실행했는데 친구가 `server.example.com:8080` 주소에 못 들어와요. 어디부터 볼까요?

문이 서버의 `127.0.0.1` 주소에만 열렸을 거예요. 기본값이 그래요. 서버의 `GatewayPorts` 설정과, 방화벽이 8080번을 허락하는지를 확인해요.
:::

::: check
"터널을 썼으니 내 앱에서 DB까지 전부 암호로 지켜진다." 맞을까요?

아니에요. 암호는 노트북의 ssh에서 서버의 SSH까지예요. 서버에서 DB까지의 마지막 구간은 SSH가 잠그지 않아요.
:::

::: check
안 보고 그려 보세요. 노트북, 방화벽, 서버, DB를 그리고 `-L` 터널의 연결 세 개를 화살표로 이어 보세요.

① 앱 → 노트북의 5433번, ② 노트북의 ssh → 서버의 22번(암호, 방화벽을 지나는 건 이것뿐), ③ 서버 → 서버의 5432번이에요. 앱의 질문은 ①로 들어가 ②의 봉투에 담겼다가 ③으로 나와요.
:::
