---
{
  "title": "Security Groups and Changing IP Addresses",
  "summary": "A security group is a list that opens the door by address, so when your home's or your server's IP changes, you are suddenly shut out."
}
---
## Why bother?

Yesterday you could SSH into your cloud server from home. This morning, suddenly, you can't. The server is running fine. What changed?

A common answer: **an IP address changed**. In front of a cloud server sits a list (the security group) that says "let in only traffic from this address to this port". But your home internet address is on loan from your internet provider and can change, and the server's public IP can change when you stop and start it. The list still holds the old address, so the door closes.

The other direction works the same way. An outside service (say, a payment API) that keeps your server's address on its allow-list will block your requests the moment that address changes.

This page uses AWS as the example. Google Cloud has VPC firewall rules and Azure has network security groups, which do the same job.

## Names first

- **Public IP address**: an address reachable from anywhere on the internet.
- **Private IP address**: an address used only inside one network. The three ranges set aside by RFC 1918 (10.0.0.0–10.255.255.255, 172.16.0.0–172.31.255.255, 192.168.0.0–192.168.255.255) are the usual ones. A laptop behind a home router and the first address an AWS server gets are both private.
- **CIDR notation (Classless Inter-Domain Routing)**: a way to write an address range as "addresses whose first so-many bits are the same". `203.0.113.7/32` means all 32 bits match, so just that one address. `0.0.0.0/0` means every IPv4 address. The IP addresses, ports and CIDR page covers it in depth.
- **Virtual Private Cloud (VPC) and subnet**: a VPC is your own network inside the cloud, and a subnet is one part of it. A subnet with a direct route to an internet gateway is public; one without is private. [VPCs and subnets](/wiki/infra/vpc-subnet) shows how the parts are made.
- **Security group**: in AWS, a virtual firewall that decides what traffic may reach and leave resources such as servers (EC2 instances). Each rule names a protocol, a port range, and a source (inbound rules) or destination (outbound rules).
- **Inbound rule and outbound rule**: rules for traffic coming in and going out.
- **Stateful**: remembering allowed connections, so their replies pass no matter what the rules for the other direction say.
- **Elastic IP address**: a fixed public IPv4 address tied to your AWS account. It is yours until you release it.
- **NAT gateway**: a network address translation (NAT) device. When a server in a private subnet goes out, it swaps the source address for its own. Nothing outside can open a connection in through it first.
- **Dynamic IP and DHCP lease**: handing out an address for a set time only, with DHCP (Dynamic Host Configuration Protocol). RFC 2131 calls that period a "lease".

As a picture, a security group is **a building's front-desk guest list**, but with home addresses instead of names. Move house (your home IP changes) and you drop off the list, even though you're the same person. The guard remembers the faces that went in and doesn't ask again on the way out (stateful). An automatically assigned public IP is **a hotel room number**: check out (stop) and you give it back; come back and you get another room. A NAT gateway is **a company's main phone number**: whichever employee calls, the other side sees the one main number.

## Where we start

| What | Value |
|---|---|
| Laptop at home | private 192.168.0.10, behind the home router |
| Home router's public IP | 203.0.113.7 (lent by the internet provider) |
| Server (EC2 instance) | private 10.0.1.25, public 198.51.100.20 (assigned automatically) |
| Security group inbound rule 1 | TCP 22 (SSH) ← 203.0.113.7/32 |
| Security group inbound rule 2 | TCP 443 (HTTPS) ← 0.0.0.0/0 |
| Security group outbound rule | all traffic → 0.0.0.0/0 (the default for a new group) |
| Payment API's allow-list | 198.51.100.20 |

The home address the server sees is the router's 203.0.113.7, not the laptop's 192.168.0.10, because private addresses don't travel the internet.

Every address comes from the ranges RFC 5737 reserves for documentation (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) or from the private ranges. None of them points at anyone real.

## Step by step

The rule on the way in: **if (protocol, port, source address) matches one of the inbound rules, it passes; if none match, it is dropped. A connection that passed is remembered, and its replies simply go out.** An AWS security group has allow rules only, no deny rules. A brand-new security group has no inbound rules at all, so nothing gets in until you add some.

::: sketch
```json
{"caption": "A security group opens the door by source address and port. When the home IP changes, the same person is shut out", "kind": "frames", "width": 860, "height": 480, "frames": [{"title": "start", "add": [{"id": "home", "type": "box", "x": 20, "y": 70, "w": 200, "h": 64, "label": "our home", "fill": "solid"}, {"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.7", "size": 19}, {"id": "str", "type": "box", "x": 20, "y": 210, "w": 200, "h": 64, "label": "a stranger", "fill": "solid"}, {"id": "strip", "type": "text", "x": 24, "y": 302, "label": "192.0.2.66", "size": 19}, {"id": "gateT", "type": "text", "x": 370, "y": 34, "label": "security group", "size": 20}, {"id": "gate", "type": "line", "x": 430, "y": 52, "x2": 430, "y2": 300}, {"id": "srv", "type": "box", "x": 640, "y": 120, "w": 200, "h": 64, "label": "server", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 644, "y": 210, "label": "private 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 644, "y": 240, "label": "public 198.51.100.20", "size": 19}, {"id": "rules", "type": "box", "x": 20, "y": 330, "w": 560, "h": 136}, {"id": "rulesT", "type": "text", "x": 36, "y": 354, "label": "inbound rules", "size": 19}, {"id": "r1", "type": "text", "x": 36, "y": 388, "label": "1. TCP 22  ← 203.0.113.7/32", "size": 19}, {"id": "r2", "type": "text", "x": 36, "y": 418, "label": "2. TCP 443 ← 0.0.0.0/0", "size": 19}, {"id": "r3", "type": "text", "x": 36, "y": 448, "label": "not on the list: dropped", "size": 19}, {"id": "mem", "type": "box", "x": 600, "y": 330, "w": 240, "h": 136}, {"id": "memT", "type": "text", "x": 616, "y": 354, "label": "remembered", "size": 19}, {"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "nothing yet", "size": 19}], "note": "A **security group** stands in front of the server like a door guard. There are two inbound rules: port 22 (SSH) only from our home address ==203.0.113.7==, and port 443 (HTTPS) from anyone. Anything not on the list stays out.", "guess": {"ask": "We connect from home (203.0.113.7) to port 22. What happens?", "choices": ["pass", "drop"], "answer": ["pass"]}}, {"title": "SSH from home", "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "1. TCP 22  ← 203.0.113.7/32", "size": 19, "tone": "blue"}, {"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "203.0.113.7 → 22", "size": 19, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 222, "y": 102, "x2": 426, "y2": 102, "label": "SSH, port 22", "size": 18, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 434, "y": 102, "x2": 636, "y2": 146, "tone": "blue"}], "note": "We connect from home to port 22. The source address is 203.0.113.7, which matches rule 1, so it **passes**. The guard ==remembers== this connection.", "guess": {"ask": "What lets the server's reply out?", "choices": ["the remembered link", "a rule for replies"], "answer": ["the remembered link"]}}, {"title": "the reply", "remove": ["a1", "a2"], "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "1. TCP 22  ← 203.0.113.7/32", "size": 19}, {"id": "b1", "type": "arrow", "x": 636, "y": 168, "x2": 434, "y2": 168, "label": "reply", "size": 18, "tone": "blue"}, {"id": "b2", "type": "arrow", "x": 426, "y": 168, "x2": 222, "y2": 120, "tone": "blue"}], "note": "The server's reply goes out. It answers a connection the guard remembered on the way in, so it **passes** whatever the outbound rules say. Remembering like this is called being stateful.", "guess": {"ask": "A stranger knocks on port 22. What does it get back?", "choices": ["a refusal", "no answer at all"], "answer": ["no answer at all"]}}, {"title": "a stranger", "remove": ["b1", "b2"], "add": [{"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "203.0.113.7 → 22", "size": 19}, {"id": "c1", "type": "arrow", "x": 222, "y": 242, "x2": 418, "y2": 242, "label": "SSH, port 22", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 421, "y": 242, "label": "✕", "size": 26, "tone": "red"}, {"id": "xnote", "type": "text", "x": 450, "y": 286, "label": "no answer, so finally 'timed out'", "size": 18, "tone": "red"}], "note": "A stranger (192.0.2.66) knocks on port 22. No rule matches, so the packets are **simply dropped**. No refusal goes back either, so the stranger waits and finally sees 'timed out'.", "guess": {"ask": "When the home address changes, do the rules follow?", "choices": ["they follow", "they stay the same"], "answer": ["they stay the same"]}}, {"title": "home IP changes", "remove": ["c1", "x", "xnote"], "add": [{"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.58", "size": 19, "tone": "red"}, {"id": "lease", "type": "text", "x": 24, "y": 190, "label": "the ISP lent a new address", "size": 18, "tone": "red"}], "note": "We restarted the home router, and the internet provider (ISP) lent us a new address. Home is now ==203.0.113.58==. The security group rules **stay as they were**.", "guess": {"ask": "We connect to port 22 from 203.0.113.58. What happens?", "choices": ["pass", "drop"], "answer": ["drop"]}}, {"title": "SSH from the new IP", "remove": ["lease"], "add": [{"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.58", "size": 19}, {"id": "r1", "type": "text", "x": 36, "y": 388, "label": "1. TCP 22  ← 203.0.113.7/32", "size": 19, "tone": "red"}, {"id": "d1", "type": "arrow", "x": 222, "y": 102, "x2": 418, "y2": 102, "label": "SSH, port 22", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 421, "y": 102, "label": "✕", "size": 26, "tone": "red"}, {"id": "mem2", "type": "text", "x": 616, "y": 426, "label": "(not the new address)", "size": 18}], "note": "We connect to port 22 from the new address. Rule 1 still allows only 203.0.113.7, so we get **dropped**. The server is fine; we just can't get in. This is exactly that morning.", "guess": {"ask": "Which source should rule 1 have to let us back in?", "choices": ["203.0.113.58/32", "203.0.113.7/32"], "answer": ["203.0.113.58/32"]}}, {"title": "fix the rule", "remove": ["d1", "x"], "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "1. TCP 22  ← 203.0.113.58/32", "size": 19, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 222, "y": 102, "x2": 426, "y2": 102, "label": "SSH, port 22", "size": 18, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 434, "y": 102, "x2": 636, "y2": 146, "tone": "blue"}, {"id": "mem2", "type": "text", "x": 616, "y": 426, "label": "203.0.113.58 → 22", "size": 19, "tone": "blue"}], "note": "Change rule 1's source to 203.0.113.58/32 and we're back in. But if the ISP changes the address again, we're shut out again. Sturdier options are under 'Where it breaks'."}]}
```
:::

The outside is on the left, the vertical line in the middle is the security group, and the server is on the right. The lower-left box is the rule list; the lower-right box is what the security group remembers. Blue means passed, red means blocked or changed.

Let's make the same calls with Python's `ipaddress` module. To show statefulness clearly, the outbound rules are left empty on purpose.

```python
import ipaddress

INBOUND = [(22, "203.0.113.7/32"),     # SSH (22): only our home public IP
           (443, "0.0.0.0/0")]         # HTTPS (443): from anywhere
OUTBOUND = []                          # no outbound rules at all, to make the point
remembered = set()                     # remembered connections: (their IP, their port, server port)

def allowed(rules, ip, port):
    return any(port == p and ipaddress.ip_address(ip) in ipaddress.ip_network(c) for p, c in rules)

def arrive(src, sport, dport):         # outside -> server
    if (src, sport, dport) in remembered or allowed(INBOUND, src, dport):
        remembered.add((src, sport, dport))
        return "pass"
    return "drop"

def leave(dst, dport, sport):          # server -> outside
    if (dst, dport, sport) in remembered:
        return "pass (reply on a remembered connection)"
    return "pass" if allowed(OUTBOUND, dst, dport) else "drop"

print("home 203.0.113.7 -> 22     :", arrive("203.0.113.7", 50001, 22))
print("server reply -> home       :", leave("203.0.113.7", 50001, 22))
print("stranger 192.0.2.66 -> 22  :", arrive("192.0.2.66", 40000, 22))
print("stranger 192.0.2.66 -> 443 :", arrive("192.0.2.66", 40001, 443))
print("server first, out to 443   :", leave("192.0.2.80", 443, 41000))
print("new home 203.0.113.58 -> 22:", arrive("203.0.113.58", 50002, 22))
```

Output

```text
home 203.0.113.7 -> 22     : pass
server reply -> home       : pass (reply on a remembered connection)
stranger 192.0.2.66 -> 22  : drop
stranger 192.0.2.66 -> 443 : pass
server first, out to 443   : drop
new home 203.0.113.58 -> 22: drop
```

- The reply went out even though there isn't a single outbound rule, because the connection was remembered. A new connection the server starts on its own, though, was blocked.
- The same stranger is dropped on port 22 and passes on port 443. Rules look at the address and the port **together**.

Now the other direction: the server going out. Here the allow-list kept by the outside service plays the guard.

::: sketch
```json
{"caption": "The way out: stopping and starting a server changes its public IP; a NAT gateway's Elastic IP stays put", "kind": "frames", "width": 860, "height": 410, "frames": [{"title": "start", "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "server", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "private 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "public 198.51.100.20", "size": 19}, {"id": "api", "type": "box", "x": 640, "y": 120, "w": 200, "h": 64, "label": "payment API", "fill": "solid"}, {"id": "allowT", "type": "text", "x": 644, "y": 58, "label": "allow-list", "size": 18}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.20", "size": 19}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 636, "y2": 152, "label": "from 198.51.100.20", "size": 18, "tone": "blue"}], "note": "The server calls a payment API. The API accepts only source addresses on its **allow-list**. The server's public IP, ==198.51.100.20==, is on the list, so the call passes.", "guess": {"ask": "We stop the server. What happens to its auto-assigned public IP?", "choices": ["it stays", "it's taken back"], "answer": ["it's taken back"]}}, {"title": "server stopped", "remove": ["go"], "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "server (stopped)", "tone": "gray", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "private 10.0.1.25", "size": 19, "tone": "blue"}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "no public IP", "size": 19, "tone": "gray"}], "note": "We **stop** the server. When a server stops, AWS **takes back** the public IP it was given automatically. The private IP 10.0.1.25 stays.", "guess": {"ask": "After starting again, the public IP is…", "choices": ["the old one", "a new one"], "answer": ["a new one"]}}, {"title": "started again", "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "server", "fill": "solid"}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "public 198.51.100.73", "size": 19, "tone": "red"}], "note": "We **start** the server again. It gets a new public IP: ==198.51.100.73==. The address it gave back can't be had again.", "guess": {"ask": "Now the server calls the API. What happens?", "choices": ["pass", "blocked"], "answer": ["blocked"]}}, {"title": "API refuses", "add": [{"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "private 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "public 198.51.100.73", "size": 19}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.20", "size": 19, "tone": "red"}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 620, "y2": 152, "label": "from 198.51.100.73", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 624, "y": 152, "label": "✕", "size": 26, "tone": "red"}], "note": "The server calls the API again. The API sees 198.51.100.73 as the source, but only 198.51.100.20 is on the list, so the call is **blocked**.", "guess": {"ask": "Through a NAT gateway, which source does the API see?", "choices": ["10.0.1.25", "198.51.100.73", "198.51.100.200"], "answer": ["198.51.100.200"]}}, {"title": "NAT gateway", "remove": ["go", "x"], "add": [{"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "no public IP", "size": 19, "tone": "gray"}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.200", "size": 19, "tone": "blue"}, {"id": "nat", "type": "box", "x": 330, "y": 120, "w": 200, "h": 64, "label": "NAT gateway", "fill": "solid", "size": 20}, {"id": "natip", "type": "text", "x": 334, "y": 212, "label": "Elastic IP", "size": 19}, {"id": "natip2", "type": "text", "x": 334, "y": 242, "label": "198.51.100.200", "size": 19, "tone": "blue"}], "note": "We add a **NAT gateway** with an **Elastic IP**, 198.51.100.200. The server sits in a private subnet with no public IP, and its way out goes through the NAT gateway. The API's list now holds 198.51.100.200.", "guess": {"ask": "Does the private IP 10.0.1.25 reach the API as it is?", "choices": ["yes, as it is", "NAT swaps it"], "answer": ["NAT swaps it"]}}, {"title": "out through NAT", "add": [{"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.200", "size": 19}, {"id": "natip2", "type": "text", "x": 334, "y": 242, "label": "198.51.100.200", "size": 19}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 326, "y2": 152, "tone": "blue"}, {"id": "go2", "type": "arrow", "x": 534, "y": 152, "x2": 636, "y2": 152, "tone": "blue"}, {"id": "srcnote", "type": "text", "x": 250, "y": 86, "label": "source swapped for the Elastic IP", "size": 18, "tone": "blue"}], "note": "The server calls the API. The NAT gateway swaps the source address for ==198.51.100.200== on the way out, so the API lets it **pass**. Replies come back to the NAT gateway, which hands them to 10.0.1.25.", "guess": {"ask": "With a second server, what must be added to the API's list?", "choices": ["10.0.1.26", "nothing"], "answer": ["nothing"]}}, {"title": "more servers", "add": [{"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 326, "y2": 152}, {"id": "go2", "type": "arrow", "x": 534, "y": 152, "x2": 636, "y2": 152}, {"id": "srcnote", "type": "text", "x": 250, "y": 86, "label": "source swapped for the Elastic IP", "size": 18}, {"id": "srv2", "type": "box", "x": 20, "y": 280, "w": 200, "h": 64, "label": "server 2", "fill": "solid"}, {"id": "srv2priv", "type": "text", "x": 24, "y": 372, "label": "private 10.0.1.26", "size": 19, "tone": "red"}, {"id": "go3", "type": "arrow", "x": 222, "y": 302, "x2": 326, "y2": 176, "tone": "red"}], "note": "Add servers (10.0.1.26), stop and start them: the source address seen outside is still just 198.51.100.200. An Elastic IP stays in your account until you release it."}]}
```
:::

Our server is on the left, the payment API on the right, and the text above the API is its allow-list. The box in the middle is the NAT gateway.

## Why it works

1. All the guard can see is the **source address and port** written on the packet. It can't tell "who" sent it, only "where from".
2. IP addresses are handed out by whoever owns the network. Your home address comes from your internet provider; an EC2 instance's automatic public IP comes from AWS's address pool. Both are on loan, and loans end.
3. Rules and allow-lists hold a **copy** of the address. When the original changes, the copy doesn't follow by itself.
4. So there are two ways out: **fix** the address (Elastic IP, NAT gateway), or look at **identity** instead of address (like Session Manager, which grants access through IAM permissions).
5. Statefulness comes from the same chain. Replies go back to a temporary port the visitor picked, so it's hard to write rules for them in advance. That is why a network ACL, which remembers nothing, needs a separate rule letting traffic out to the temporary ports (1024–65535). Letting remembered connections through is simpler and narrower.

::: why
Security groups and allow-lists are lists of "where from". Addresses are borrowed and change; the lists don't change with them. So either use an address that doesn't change, or check identity instead of address.
:::

## Where it breaks

- **"Allow only my IP" breaks when your home address changes.** The AWS troubleshooting guide says that on "Connection timed out" you should check for a rule allowing your computer's public IPv4 address. It notes that through a corporate network or an internet provider (ISP) your address may not be static, and suggests allowing the range of addresses your side uses instead of a single address.
- **Opening port 22 to 0.0.0.0/0 lets anyone knock.** AWS recommends allowing only specific address ranges in rules for SSH (22) and RDP (3389).
- **Stopping and starting a server changes its automatic public IP.** It is released when the instance is stopped, hibernated or terminated, and a new one is assigned on start. The private IP stays through a stop and start. If you put the address in DNS, you must update it, and AWS says it can take up to 24 hours for a new address to spread through dynamic DNS.
- **Elastic IPs aren't free either.** AWS charges for every public IPv4 address, including those on running instances and Elastic IPs, even an Elastic IP you hold without using. The default limit is 5 per Region per account.
- **Removing a rule may not cut connections that are already open.** A security group keeps letting tracked connections through until they time out. Untracked flows, such as one opened to 0.0.0.0/0 in both directions, are cut the moment the rule goes. If you need an immediate cut, use a network ACL, which remembers nothing.
- **Attaching or removing an Elastic IP can make SSH say "Host key verification failed".** You are reaching the same server at a different address, which no longer matches the record saved on your computer.

**There are ways to lean less on addresses.**

- **Session Manager**: a part of AWS Systems Manager. You reach the server without opening inbound ports, keeping bastion hosts or managing SSH keys. IAM policies decide who may open which server, and sessions can be logged. It checks identity, not address.
- **EC2 Instance Connect Endpoint**: the AWS docs describe it as letting you connect from the internet to an instance that has no public IPv4 address.
- **Bastion host**: keep a single entry server in a public subnet, and let the other servers accept SSH only from its private address. There is one outside door instead of many, but that door's rule still judges by address.
- **VPN**: put your device on the private network, and the security group only needs the VPN side's address range, which rarely changes.

## Compared with

:::: compare
::: col
**Security group (AWS)**

- Attached to an instance's network interface
- Allow rules only
- Stateful: replies to allowed connections pass automatically
- Attach several groups and all their rules are gathered into one set
:::
::: col
**Network ACL (AWS)**

- Attached to a subnet
- Remembers nothing, so replies need rules too (temporary ports 1024–65535)
- A blocking rule also cuts connections already open
:::
::::

Next to the same device in other clouds:

| | AWS security group | Google Cloud VPC firewall rules | Azure network security group |
|---|---|---|---|
| Stateful | yes | yes | yes |
| Rule actions | allow only | allow or deny | allow or deny, priority 100–4096 |
| Traffic in from the internet with no rules | blocked | blocked (implied deny) | blocked (default rule DenyAllInbound) |

**IP allow-lists versus identity checks** are worth comparing too. An IP list looks at "where from"; a sign-in or IAM permission looks at "who". You're still you when your home address changes, so granting access by identity isn't shaken by address changes.

## Check yourself

::: check
Widen rule 1's source to 203.0.113.0/24. Can you still get in after the home address changes to 203.0.113.58? What does it cost?

Yes. 203.0.113.0/24 covers the 256 addresses from 203.0.113.0 to 203.0.113.255, and 203.0.113.58 is one of them. The price: anyone at any of those 256 addresses can knock on port 22.
:::

::: check
You stopped the server and started it again, and now the payment API rejects your requests. Explain why, and give two fixes.

The automatically assigned public IP was released on stop, and a new one came on start. Attach an Elastic IP to the server, or put the server in a private subnet and send its traffic out through a NAT gateway with an Elastic IP. Either way, the source address stays fixed.
:::

::: check
In your own words: why does the SSH reply still reach home after you deleted every outbound rule?

Security groups are stateful. They remember a connection let in by an inbound rule, and its replies go out whatever the outbound rules say.
:::

::: check
Rebuild it without looking: using the `ipaddress` module, write a function that takes a list of (port, CIDR) rules, a source address and a port, and returns "pass" or "drop".

For each rule, if the port matches and `ipaddress.ip_address(source) in ipaddress.ip_network(cidr)`, return "pass"; if no rule matches by the end, return "drop".
:::
