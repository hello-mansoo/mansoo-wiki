## What you will learn

What is an AZ, and why run in two? What is a TTL, how does an A record differ from a CNAME, and what does Cloudflare do for you? This topic doesn't ask you to memorize the names all at once. It starts with a single server and shows, one at a time, **which part is added when something breaks**. Once you see that each part is there to stop a particular failure, the names stick by themselves.

Every example uses a made-up bakery, `example.com`. The explanations are based on the official documents of AWS and Cloudflare, and the ideas are the same in other clouds.

## Suggested order

1. **The big picture**: [infrastructure, one part at a time](/wiki/infra/infra-map). Start here. It shows where every other page fits.
2. **Servers and networks**: [Regions and availability zones](/wiki/infra/region-az) → [why two zones](/wiki/infra/multi-az) → [VPCs and subnets](/wiki/infra/vpc-subnet) → [security groups and changing IP addresses](/wiki/infra/security-group-ip) → [load balancers and health checks](/wiki/infra/load-balancer) → [scaling up or out](/wiki/infra/scaling).
3. **Domains and DNS**: [from buying a domain to a live site](/wiki/infra/domain-to-site) → [DNS records](/wiki/infra/dns-records) → [TTL](/wiki/infra/dns-ttl).
4. **In front of the site**: [what Cloudflare does](/wiki/infra/cloudflare).
5. **Running and releasing**: [VMs, containers and serverless](/wiki/infra/vm-container-serverless) → [releasing without stopping](/wiki/infra/deploy-strategies) → [how long 99.9% lets you be down](/wiki/infra/availability-nines).

**Where should you start?** If you are connecting a domain right now, part 3 alone will do. If you want to know about AZs and redundancy, read part 1 and then the first two pages of part 2. If IP addresses and DNS lookups are new to you, skim [IP addresses, ports and CIDR](/wiki/cs/ip-port-cidr) and [DNS resolution](/wiki/cs/dns) first.

**How is this different from CS Fundamentals?** [CS Fundamentals](/wiki/cs) covers **how** IP, DNS lookups, TLS and HTTP caching **work**. This topic covers what you do with them: **where your servers go, how they are joined, and who gets in**. Where a name appears in both, the principle is one link away.

## Questions to carry

- What fails without this part? Which failure does it stop?
- If this part stops, what stops with it? Is there only one?
- When does a change become visible? Who still remembers the old answer?
- Which company, and which screen, is this done on?

The table of contents is in the suggested order. The map below shows why the pages connect, with a reason for each link.
