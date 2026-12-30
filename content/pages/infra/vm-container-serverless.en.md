---
{
  "title": "VM · Container · Serverless",
  "summary": "Three ways to run your code. They differ in how much you look after yourself and where someone else takes over."
}
---
## Why bother?

"But it works on my machine." On the server it won't start. The language version is different, a library is missing, another program already uses the port. How do you make it run the same everywhere?

There are three main ways. Imitate a whole computer (a virtual machine), pack the program with just what it needs (a container), or hand over the code and leave the rest to someone else (serverless). **The question isn't which is newer but how much you want to look after yourself.**

## Names first

- **Kernel**: the heart of an operating system. Everything that touches the hardware goes through it.
- **Virtual machine (VM)**: software that pretends to be a whole computer. Each one starts its own complete operating system. A server rented in the cloud (such as EC2) is usually one of these.
- **Container**: an isolated process with its own files. It shares the kernel of the computer it runs on. Docker is the best-known tool.
- **Image**: the package of files and settings needed to start a container. The same image starts the same way anywhere.
- **Serverless**: there are servers; **you just don't look after them**. You upload a function and it is started when a request comes. AWS Lambda is the best-known one.
- **Cold start**: the time needed to get a function ready when it has been idle.

Think of housing. A VM is a **detached house** with its own boiler. A container is an **apartment**: your own walls, shared pipes. Serverless is a **hotel room**: you get a key when you need it and someone else cleans.

## Step by step

Let's run programs A and B, which need different Python versions, on one computer.

::: sketch
```json
{"kind": "frames", "caption": "The blue part, yours to look after, keeps shrinking", "width": 480, "height": 350, "frames": [{"title": "straight on one computer", "note": "A needs Python 3.9 and B needs 3.14. Installed in one place they **clash**: upgrade for one and the other stops.", "add": [{"id": "app0", "type": "box", "x": 24, "y": 118, "w": 206, "h": 44, "label": "program A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 118, "w": 206, "h": 44, "label": "program B", "size": 16, "tone": "blue"}, {"id": "py", "type": "box", "x": 14, "y": 176, "w": 452, "h": 44, "label": "which Python?", "size": 17, "tone": "red", "fill": "hachure"}, {"id": "os", "type": "box", "x": 14, "y": 234, "w": 452, "h": 44, "label": "operating system (kernel)", "size": 17, "tone": "blue"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "computer (hardware)", "size": 17, "tone": "gray"}], "guess": {"ask": "What splits a computer so completely that they can't clash?", "choices": ["VM", "a faster CPU", "DNS"], "answer": ["VM"]}}, {"title": "virtual machines", "note": "The computer pretends to be two. No clash, but there are **two operating systems**, so it is heavy and slow to start.", "remove": ["py", "os"], "add": [{"id": "v0", "type": "box", "x": 14, "y": 36, "w": 226, "h": 194, "tone": "blue"}, {"id": "v1", "type": "box", "x": 240, "y": 36, "w": 226, "h": 194, "tone": "blue"}, {"id": "vt0", "type": "text", "x": 26, "y": 54, "label": "VM 1", "tone": "blue", "size": 15}, {"id": "vt1", "type": "text", "x": 252, "y": 54, "label": "VM 2", "tone": "blue", "size": 15}, {"id": "app0", "type": "box", "x": 24, "y": 70, "w": 206, "h": 44, "label": "program A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 70, "w": 206, "h": 44, "label": "program B", "size": 16, "tone": "blue"}, {"id": "py0", "type": "box", "x": 24, "y": 122, "w": 206, "h": 44, "label": "Python 3.9", "size": 16, "tone": "blue"}, {"id": "py1", "type": "box", "x": 250, "y": 122, "w": 206, "h": 44, "label": "Python 3.14", "size": 16, "tone": "blue"}, {"id": "os0", "type": "box", "x": 24, "y": 174, "w": 206, "h": 44, "label": "OS (kernel)", "size": 16, "tone": "red"}, {"id": "os1", "type": "box", "x": 250, "y": 174, "w": 206, "h": 44, "label": "OS (kernel)", "size": 16, "tone": "red"}, {"id": "hv", "type": "box", "x": 14, "y": 238, "w": 452, "h": 44, "label": "hypervisor: splits the computer", "size": 17, "tone": "gray"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "computer (hardware)", "size": 17, "tone": "gray"}], "guess": {"ask": "To make it lighter, what could they share?", "choices": ["the kernel", "the program", "Python"], "answer": ["the kernel"]}}, {"title": "containers", "note": "They **share one kernel** and keep only their files and Python apart. That package is the image, and it starts the same way anywhere.", "remove": ["os0", "os1", "hv"], "add": [{"id": "v0", "type": "box", "x": 14, "y": 66, "w": 226, "h": 114, "tone": "blue"}, {"id": "v1", "type": "box", "x": 240, "y": 66, "w": 226, "h": 114, "tone": "blue"}, {"id": "vt0", "type": "text", "x": 26, "y": 50, "label": "container 1", "tone": "blue", "size": 15}, {"id": "vt1", "type": "text", "x": 252, "y": 50, "label": "container 2", "tone": "blue", "size": 15}, {"id": "app0", "type": "box", "x": 24, "y": 76, "w": 206, "h": 44, "label": "program A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 76, "w": 206, "h": 44, "label": "program B", "size": 16, "tone": "blue"}, {"id": "py0", "type": "box", "x": 24, "y": 128, "w": 206, "h": 44, "label": "Python 3.9", "size": 16, "tone": "blue"}, {"id": "py1", "type": "box", "x": 250, "y": 128, "w": 206, "h": 44, "label": "Python 3.14", "size": 16, "tone": "blue"}, {"id": "eng", "type": "box", "x": 14, "y": 186, "w": 452, "h": 40, "label": "container engine (such as Docker)", "size": 16}, {"id": "os", "type": "box", "x": 14, "y": 238, "w": 452, "h": 44, "label": "operating system (one shared kernel)", "size": 17, "tone": "red"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "computer (hardware)", "size": 17, "tone": "gray"}]}, {"title": "serverless functions", "note": "Now **code is all** you hand over. It starts when called and you pay per use. In return it can't run for long, and it is a little late after a rest.", "remove": ["v0", "v1", "vt0", "vt1", "py0", "py1", "eng", "os", "hw"], "add": [{"id": "app0", "type": "box", "x": 24, "y": 66, "w": 206, "h": 44, "label": "function A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 66, "w": 206, "h": 44, "label": "function B", "size": 16, "tone": "blue"}, {"id": "cloud", "type": "box", "x": 14, "y": 150, "w": 452, "h": 186, "tone": "gray"}, {"id": "c1", "type": "text", "x": 94, "y": 186, "label": "looked after by the cloud provider", "size": 18, "tone": "gray"}, {"id": "c2", "type": "text", "x": 94, "y": 222, "label": "runtime · operating system · computer", "size": 16, "tone": "gray"}, {"id": "c3", "type": "text", "x": 96, "y": 262, "label": "started when called, stopped when idle", "size": 16, "tone": "red"}]}]}
```
:::

Lower means closer to the hardware. Blue is what you look after; gray is shared or looked after by others. From step to step the blue part shrinks.

| | VM | Container | Serverless function |
| --- | --- | --- | --- |
| Time to start | starts a whole operating system (tens of seconds to minutes) | starts a process (about a second) | a short wait after being idle, then at once |
| What you look after | even operating system updates | the image and where it runs | the code |
| When idle | you pay as long as it is on | you pay if its server is on | almost nothing if nobody calls it |
| Isolation | strongest (its own kernel) | shares a kernel | the provider's job |

## Where it breaks

- **What you save inside a container disappears.** Delete it, start a new one, and you are back at the image. Keep what matters in a database, a volume or file storage.
- **A container doesn't come back to life by itself.** Spreading them over machines and restarting the dead ones is the job of a manager such as Kubernetes or ECS. With two or three containers you can do without.
- **Serverless can't run for long.** A Lambda function gets up to 30 minutes per call, and such limits change. Split longer work up, or give it to something else.
- **Serverless and database connections.** When requests flood in there may be hundreds of functions, each opening its own connection, until none are left. Put a connection pooler in between.
- **If it is always busy, serverless can cost more.** Paying per use is good for work that comes now and then. If it runs flat out all day, a server that stays on may be cheaper, so do the sum.

## Check yourself

::: check
Why does a container start faster than a VM?

There is no operating system to start. It just begins one isolated process on a kernel that is already running.
:::

::: check
A few times a month, when someone uploads a picture, it must be made smaller. Which of the three fits?

A serverless function. The work is short and rare, so there is no reason to keep a server on all month.
:::
