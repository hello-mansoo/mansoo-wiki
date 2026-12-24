---
{
  "title": "Virtual environments and packages",
  "summary": "Give each project its own site-packages folder so installed packages don't get mixed up."
}
---
## Why bother?

Run `pip install` as is, and the package goes into that Python's shared folder (site-packages). What if project A needs version 1.x of some package and project B needs 2.x? The shared folder can hold only one, so one side breaks. If it's the Python that came with the operating system, even system tools can wobble.

A virtual environment removes the clash by giving **each project its own site-packages folder**.

## Names first

- **Package and PyPI (Python Package Index)**: a bundle of someone else's library code, and the public store that collects them.
- **pip**: the standard tool that downloads packages from PyPI and installs them. You write `python -m pip install name`.
- **site-packages**: the folder where installed packages land. It is in the `sys.path` list that import searches.
- **Virtual environment (venv)**: a folder with a link to the original Python executable and its own site-packages. You make one with `python3 -m venv .venv`.
- **The PATH environment variable**: the list of folders the shell searches for command names such as `python` and `pip`. Earlier folders win.
- **Activate**: a script that puts the virtual environment's bin folder at the front of PATH.
- **requirements.txt, pyproject.toml, lock file**: files that list the packages you need and their exact versions.
- **uv**: a Python package and project manager made by Astral. Its official docs call it "an extremely fast Python package and project manager, written in Rust".

As an analogy, a virtual environment is a personal locker for each project. Instead of mixing things in the shared storeroom, you put them only in your own locker. activate is the key ring that decides which locker you open.

## Step by step

At first there is the original Python and its one shared site-packages, used by every project. We add a virtual environment and install a practice package (hello).

::: sketch
```json
{"caption": "A virtual environment's folders appear, and which python and pip run changes", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "start", "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "start: one project folder", "tone": "ink", "size": 20}, {"id": "t0", "type": "text", "x": 24, "y": 74, "label": "my-project/", "size": 20}, {"id": "t1", "type": "text", "x": 24, "y": 104, "label": "  main.py", "size": 18}, {"id": "wh0", "type": "text", "x": 360, "y": 74, "label": "what the commands run", "tone": "mute", "size": 18}, {"id": "wh1", "type": "text", "x": 360, "y": 104, "label": "python → (not found)", "size": 18, "tone": "ink"}, {"id": "wh2", "type": "text", "x": 360, "y": 134, "label": "pip → (not found)", "size": 18, "tone": "ink"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "original /usr/bin/python3 3.9.6, shared site-packages", "tone": "ink", "size": 18}], "note": "The project folder holds only main.py. Anything you install goes into the **shared site-packages** below. On this Mac's PATH, the `python` and `pip` commands were not found.", "guess": {"ask": "Does python3 -m venv .venv copy all of Python?", "choices": ["copies everything", "a link and own folders"], "answer": ["a link and own folders"]}}, {"title": "make the venv", "remove": ["wh0", "wh1", "wh2"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ python3 -m venv .venv", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 164, "label": "    bin/  activate · pip · python", "size": 18, "tone": "red"}, {"id": "t4", "type": "text", "x": 24, "y": 194, "label": "    lib/python3.9/site-packages/", "size": 18, "tone": "red"}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools", "size": 18, "tone": "red"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "red"}, {"id": "cfg", "type": "text", "x": 360, "y": 74, "label": "bin/python3: a link", "size": 18}, {"id": "cfg2", "type": "text", "x": 360, "y": 104, "label": "version = 3.9.6", "size": 18}, {"id": "cfg3", "type": "text", "x": 360, "y": 134, "label": "include-system-site-packages", "size": 18}, {"id": "cfg4", "type": "text", "x": 360, "y": 160, "label": "   = false", "size": 18}], "note": "A `.venv` folder appears. bin/python3 is a ==link== to the original python3, so it's light. site-packages is **separate**, holding only pip and setuptools at first.", "guess": {"ask": "What does activate change?", "choices": ["the front of PATH", "installed packages"], "answer": ["the front of PATH"]}}, {"title": "activate", "remove": ["cfg", "cfg2", "cfg3", "cfg4"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ source .venv/bin/activate", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "ink"}, {"id": "t3", "type": "text", "x": 24, "y": 164, "label": "    bin/  activate · pip · python", "size": 18, "tone": "ink"}, {"id": "t4", "type": "text", "x": 24, "y": 194, "label": "    lib/python3.9/site-packages/", "size": 18, "tone": "ink"}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools", "size": 18, "tone": "ink"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "ink"}, {"id": "wh0", "type": "text", "x": 360, "y": 74, "label": "what the commands run", "tone": "mute", "size": 18}, {"id": "wh1", "type": "text", "x": 360, "y": 104, "label": "python → .venv/bin/python", "size": 18, "tone": "red"}, {"id": "wh2", "type": "text", "x": 360, "y": 134, "label": "pip → .venv/bin/pip", "size": 18, "tone": "red"}, {"id": "wh3", "type": "text", "x": 360, "y": 164, "label": "PATH now starts with .venv/bin", "size": 18, "tone": "blue"}], "note": "activate just puts `.venv/bin` at the front of PATH. So the `python` and `pip` commands now point at ==this folder's copies==."}, {"title": "python starts", "remove": ["wh0", "wh1", "wh2", "wh3"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ run python", "tone": "red", "size": 20}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "red"}, {"id": "sp0", "type": "text", "x": 360, "y": 74, "label": "reads pyvenv.cfg and sets", "tone": "mute", "size": 18}, {"id": "sp1", "type": "text", "x": 360, "y": 104, "label": "sys.prefix = .venv", "size": 18, "tone": "red"}, {"id": "sp2", "type": "text", "x": 360, "y": 134, "label": "packages: .venv's site-packages", "size": 18, "tone": "blue"}, {"id": "sp3", "type": "text", "x": 360, "y": 164, "label": "standard library: the original", "size": 18}], "note": "At start-up, the venv's python reads the pyvenv.cfg beside it and sets `sys.prefix` to .venv. Packages come from **inside .venv**; the standard library comes from the original Python."}, {"title": "pip install", "remove": ["sp0", "sp1", "sp2", "sp3"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ python -m pip install ./hello_pkg", "tone": "red", "size": 20}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools · hello", "size": 18, "tone": "red"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "ink"}], "note": "pip installs into the site-packages of the python that ran it. The practice package (hello) went ==only into .venv==.", "guess": {"ask": "What happens with import hello on the original python (/usr/bin/python3)?", "choices": ["it works", "ModuleNotFoundError"], "answer": ["ModuleNotFoundError"]}}, {"title": "original python", "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ /usr/bin/python3 -c \"import hello\"", "tone": "red", "size": 20}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools · hello", "size": 18, "tone": "ink"}, {"id": "r1", "type": "text", "x": 360, "y": 74, "label": ".venv/bin/python →", "size": 18}, {"id": "r1b", "type": "text", "x": 376, "y": 104, "label": "import hello → works", "size": 18, "tone": "blue"}, {"id": "r2", "type": "text", "x": 360, "y": 144, "label": "/usr/bin/python3 →", "size": 18}, {"id": "r2b", "type": "text", "x": 376, "y": 174, "label": "ModuleNotFoundError", "size": 18, "tone": "red"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "original /usr/bin/python3 3.9.6, shared site-packages", "tone": "red", "size": 18}], "note": "The venv's python finds hello; the original python raises **ModuleNotFoundError**. ==Which python you ran== decides which packages you get."}, {"title": "keep a list", "remove": ["r1", "r1b", "r2", "r2b"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ pip freeze > requirements.txt", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "gray"}, {"id": "req", "type": "text", "x": 24, "y": 284, "label": "  requirements.txt: hello-pkg==1.0", "size": 18, "tone": "red"}, {"id": "c1", "type": "text", "x": 360, "y": 74, "label": "commit: main.py,", "size": 18, "tone": "blue"}, {"id": "c1b", "type": "text", "x": 360, "y": 100, "label": "   requirements.txt", "size": 18, "tone": "blue"}, {"id": "c2", "type": "text", "x": 360, "y": 134, "label": "don't commit: .venv/", "size": 18, "tone": "gray"}, {"id": "c3", "type": "text", "x": 360, "y": 160, "label": "   (rebuild it from the list)", "size": 18, "tone": "gray"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "original /usr/bin/python3 3.9.6, shared site-packages", "tone": "ink", "size": 18}], "note": "`pip freeze` records the installed versions. Commit the list file; don't commit the `.venv` folder, rebuild it from the list."}]}
```
:::

Red marks what the command just changed. The left side is the project folder; the right side is what runs and what it sees at that moment.

Now the same in code. We install the practice package without internet and ask both pythons. If `sys.prefix` differs from `sys.base_prefix`, you are inside a virtual environment (venv docs).

```python
import os, subprocess, sys, tempfile, venv
d = os.path.join(tempfile.mkdtemp(), ".venv")
venv.create(d, with_pip=True)                  # same as python3 -m venv .venv
vpy = os.path.join(d, "bin", "python")         # the virtual environment's python
pkg = os.path.join(os.path.dirname(d), "hello_pkg")
os.makedirs(pkg)                               # a practice package (installs without internet)
with open(os.path.join(pkg, "setup.py"), "w") as f:
    f.write("from setuptools import setup\nsetup(name='hello-pkg', version='1.0', py_modules=['hello'])\n")
with open(os.path.join(pkg, "hello.py"), "w") as f:
    f.write("def hi():\n    return 'hi'\n")
subprocess.run([vpy, "-m", "pip", "install", "-q", "--no-index", "--disable-pip-version-check", pkg],
               check=True, capture_output=True)
ask = ("import sys\nprint('  inside a virtual environment?', sys.prefix != sys.base_prefix)\n"
       "try:\n    import hello\n    print('  import hello →', hello.hi())\n"
       "except ModuleNotFoundError as e:\n    print('  import hello →', e)\n")
for name, py in [("the venv's python", vpy), ("the original python", sys.executable)]:
    print(name)
    print(subprocess.run([py, "-c", ask], capture_output=True, text=True).stdout, end="")
print(open(os.path.join(d, "pyvenv.cfg")).read().strip())
```

Output

```text
the venv's python
  inside a virtual environment? True
  import hello → hi
the original python
  inside a virtual environment? False
  import hello → No module named 'hello'
home = /Library/Developer/CommandLineTools/usr/bin
include-system-site-packages = false
version = 3.9.6
```

## Why it works

1. import searches the folders in the `sys.path` list from the front (see Modules and import).
2. The venv's python is a link to the original python. But at start-up it reads the pyvenv.cfg beside it and sets `sys.prefix` to .venv. So the site-packages entry in `sys.path` points inside .venv.
3. The standard library is used as is from the original Python that the `home` line points to, which keeps the venv light.
4. So "which python did you run?" decides "which packages do you get?". activate only makes that python easy to call; the official docs say you can skip activation and call `.venv/bin/python` by its path.

## Where it breaks

- **Don't move or commit the `.venv` folder.** Paths inside it are tied to where it was made, so commit only the list file and recreate the venv elsewhere.
- **The Python version follows the Python that made it.** The `version = 3.9.6` line in pyvenv.cfg above records it.
- **The `pip` and `python` commands can point at different Pythons.** Even on the Mac this page was made on, the `python3` command on PATH pointed at a separately installed 3.8.5, while the `/usr/bin/python3` file was 3.9.6. That's why `python -m pip install` is recommended: it surely runs the pip of the python you are running.
- **uv is not installed on this Mac, so it was not run here.** According to its official docs you use `uv init`, `uv add package`, `uv run command` and `uv venv`; commit the uv.lock file beside pyproject.toml, and don't commit .venv. "10–100x faster than pip" is the docs' own claim.

## Compared with

:::: compare
::: col
**Without a virtual environment**

Every project shares one site-packages. When one project upgrades a version, another project can break.
:::
::: col
**With a virtual environment**

Each project has its own site-packages inside .venv. One list file reinstalls the same versions anywhere.
:::
::::

::: fold
**If you know JavaScript**

- Node installs packages into **the project folder's node_modules** by default. When looking things up, it climbs: this folder's node_modules, then the parent folder's node_modules, and so on.
- Matching them up: the venv's site-packages ↔ node_modules, requirements.txt and pyproject.toml ↔ package.json, uv.lock ↔ package-lock.json.
- Same: commit only the list files and recreate the install folder.
- Different: Node is per-project from the start, so nothing gets mixed even if you do nothing. Python mixes everything into the shared folder if you do nothing, so you have to make the virtual environment **yourself**.
:::

## Check yourself

::: check
How do you use an environment's packages without activating it?

Run that environment's python by its path: `.venv/bin/python my_script.py`. Activation is a convenience that only changes PATH; what matters is which python you run.
:::

::: check
You installed with `pip install`, but running with `python` gives ModuleNotFoundError. What do you suspect first?

That the `pip` and `python` commands point at different Pythons (different environments). Install with `python -m pip install package` into the python you actually use, and check which environment it is with `python -c "import sys; print(sys.prefix)"`.
:::

::: check
Rebuild it without looking: write the three commands that make a virtual environment for a new project, install a package, and let someone else install the same versions.

`python3 -m venv .venv`, `.venv/bin/python -m pip install package`, `.venv/bin/python -m pip freeze > requirements.txt`. The other person makes a virtual environment and runs `python -m pip install -r requirements.txt`.
:::
