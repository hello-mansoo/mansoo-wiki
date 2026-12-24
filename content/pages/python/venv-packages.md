---
{
  "title": "가상 환경과 패키지",
  "titleEn": "venv · pip · uv",
  "summary": "프로젝트마다 site-packages 폴더를 따로 만들어, 설치한 패키지가 섞이지 않게 해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["venv","pip","uv","packaging"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"python/modules-import","kind":"builds_on","reason":"import는 sys.path 목록에서 모듈을 찾고, 가상 환경은 그 목록의 site-packages 칸을 프로젝트 폴더 안으로 바꿔요. import가 모듈을 찾는 순서를 먼저 보면 가상 환경이 왜 통하는지 보여요."},
    {"to":"javascript/modules-esm-cjs","kind":"contrasts","reason":"Node는 프로젝트의 node_modules 폴더부터 위로 올라가며 찾아서 프로젝트별 설치가 기본이에요. Python은 그런 기본이 없어 가상 환경을 직접 만들어야 같은 효과가 나요. 두 방식을 비교해 볼 수 있어요."},
    {"to":"python/type-hints","kind":"related","reason":"타입 힌트를 검사하는 mypy 같은 개발 도구도 패키지라서 가상 환경에 설치해요. 프로젝트마다 다른 검사기 버전을 섞지 않고 쓰는 예로 타입 힌트를 이어 볼 수 있어요."}
  ],
  "sources": [
    {"title":"venv — Creation of virtual environments","url":"https://docs.python.org/3/library/venv.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Install packages in a virtual environment using pip and venv","url":"https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/","publisher":"Python Packaging Authority","kind":"official","accessed":"2026-12-21"},
    {"title":"uv documentation","url":"https://docs.astral.sh/uv/","publisher":"Astral","kind":"official","accessed":"2026-12-21"},
    {"title":"uv — Project structure and files","url":"https://docs.astral.sh/uv/concepts/projects/layout/","publisher":"Astral","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`pip install` 명령을 그냥 실행하면 패키지가 그 Python의 공용 폴더(site-packages)에 들어가요. A 프로젝트는 어떤 패키지의 1.x 버전이, B 프로젝트는 2.x 버전이 필요하면 어떻게 될까요? 공용 폴더에는 하나만 있을 수 있으니 한쪽이 깨져요. 운영체제에 딸린 Python이라면 시스템 도구까지 흔들릴 수 있어요.

가상 환경은 **프로젝트마다 site-packages 폴더를 따로** 만들어서 이 충돌을 없애요.

## 이름부터 알고 가요

- **패키지(package)와 PyPI(Python Package Index)**: 남이 만든 라이브러리 묶음과, 그걸 모아 둔 공개 저장소예요.
- **pip**: PyPI에서 패키지를 받아 설치하는 표준 도구예요. `python -m pip install 이름` 꼴로 써요.
- **site-packages**: 설치한 패키지가 놓이는 폴더예요. import가 모듈을 찾는 `sys.path` 목록에 들어 있어요.
- **가상 환경(virtual environment, venv)**: 원래 Python 실행 파일을 가리키는 링크와 자기만의 site-packages를 가진 폴더예요. `python3 -m venv .venv` 명령으로 만들어요.
- **PATH 환경 변수**: 셸이 `python`, `pip` 같은 명령 이름을 찾아볼 폴더 목록이에요. 앞에 있는 폴더가 먼저예요.
- **활성화(activate)**: PATH 맨 앞에 가상 환경의 bin 폴더를 끼워 넣는 스크립트예요.
- **requirements.txt, pyproject.toml, 잠금 파일(lock file)**: 필요한 패키지 목록과 정확한 버전을 적어 둔 파일이에요.
- **uv**: Astral이 만든 Python 패키지·프로젝트 관리 도구예요. 공식 문서는 "Rust로 짠 매우 빠른 Python 패키지·프로젝트 관리자"라고 소개해요.

비유하면 가상 환경은 프로젝트마다 둔 개인 사물함이에요. 공용 창고에 물건을 섞어 두지 않고 내 사물함에만 넣어요. activate는 "어느 사물함을 열지"만 정해 주는 열쇠고리예요.

## 한 칸씩 따라가 봐요

처음에는 원래 Python 하나와 그 공용 site-packages 하나가 있고, 모든 프로젝트가 이것을 같이 써요. 여기에 가상 환경을 만들고, 연습용 패키지(hello)를 설치해 볼게요.

::: sketch
```json
{"caption": "가상 환경(.venv)의 폴더가 생기고, 어느 python과 pip이 실행되는지 바뀌는 과정", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "처음", "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "처음: 프로젝트 폴더 하나", "tone": "ink", "size": 20}, {"id": "t0", "type": "text", "x": 24, "y": 74, "label": "my-project/", "size": 20}, {"id": "t1", "type": "text", "x": 24, "y": 104, "label": "  main.py", "size": 18}, {"id": "wh0", "type": "text", "x": 360, "y": 74, "label": "명령이 가리키는 파일", "tone": "mute", "size": 18}, {"id": "wh1", "type": "text", "x": 360, "y": 104, "label": "python → (없음)", "size": 18, "tone": "ink"}, {"id": "wh2", "type": "text", "x": 360, "y": 134, "label": "pip → (없음)", "size": 18, "tone": "ink"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "원래 Python: /usr/bin/python3 3.9.6, 공용 site-packages", "tone": "ink", "size": 18}], "note": "프로젝트 폴더에는 main.py뿐이에요. 패키지를 설치하면 아래 **공용 site-packages**로 가요. 이 맥의 PATH에서는 `python`, `pip` 명령을 찾지 못했어요.", "guess": {"ask": "python3 -m venv .venv는 Python을 통째로 복사할까요?", "choices": ["통째로 복사해요", "링크와 따로 쓰는 폴더만"], "answer": ["링크와 따로 쓰는 폴더만"]}}, {"title": "venv 만들기", "remove": ["wh0", "wh1", "wh2"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ python3 -m venv .venv", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 164, "label": "    bin/  activate · pip · python", "size": 18, "tone": "red"}, {"id": "t4", "type": "text", "x": 24, "y": 194, "label": "    lib/python3.9/site-packages/", "size": 18, "tone": "red"}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools", "size": 18, "tone": "red"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "red"}, {"id": "cfg", "type": "text", "x": 360, "y": 74, "label": "bin/python3: 원래 것의 링크", "size": 18}, {"id": "cfg2", "type": "text", "x": 360, "y": 104, "label": "version = 3.9.6", "size": 18}, {"id": "cfg3", "type": "text", "x": 360, "y": 134, "label": "include-system-site-packages", "size": 18}, {"id": "cfg4", "type": "text", "x": 360, "y": 160, "label": "   = false", "size": 18}], "note": "`.venv` 폴더가 생겼어요. bin/python3은 원래 python3을 가리키는 ==링크==라서 가벼워요. site-packages는 **따로**이고 처음엔 pip과 setuptools만 있어요.", "guess": {"ask": "activate는 무엇을 바꿀까요?", "choices": ["PATH 맨 앞", "설치된 패키지"], "answer": ["PATH 맨 앞"]}}, {"title": "activate", "remove": ["cfg", "cfg2", "cfg3", "cfg4"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ source .venv/bin/activate", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "ink"}, {"id": "t3", "type": "text", "x": 24, "y": 164, "label": "    bin/  activate · pip · python", "size": 18, "tone": "ink"}, {"id": "t4", "type": "text", "x": 24, "y": 194, "label": "    lib/python3.9/site-packages/", "size": 18, "tone": "ink"}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools", "size": 18, "tone": "ink"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "ink"}, {"id": "wh0", "type": "text", "x": 360, "y": 74, "label": "명령이 가리키는 파일", "tone": "mute", "size": 18}, {"id": "wh1", "type": "text", "x": 360, "y": 104, "label": "python → .venv/bin/python", "size": 18, "tone": "red"}, {"id": "wh2", "type": "text", "x": 360, "y": 134, "label": "pip → .venv/bin/pip", "size": 18, "tone": "red"}, {"id": "wh3", "type": "text", "x": 360, "y": 164, "label": "PATH 맨 앞에 .venv/bin", "size": 18, "tone": "blue"}], "note": "activate는 PATH 맨 앞에 `.venv/bin` 폴더를 끼워 넣을 뿐이에요. 그래서 `python`, `pip` 명령이 ==이 폴더의 것==을 가리켜요."}, {"title": "python 시작", "remove": ["wh0", "wh1", "wh2", "wh3"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ python 실행", "tone": "red", "size": 20}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "red"}, {"id": "sp0", "type": "text", "x": 360, "y": 74, "label": "pyvenv.cfg를 읽고 정해요", "tone": "mute", "size": 18}, {"id": "sp1", "type": "text", "x": 360, "y": 104, "label": "sys.prefix = .venv", "size": 18, "tone": "red"}, {"id": "sp2", "type": "text", "x": 360, "y": 134, "label": "패키지: .venv의 site-packages", "size": 18, "tone": "blue"}, {"id": "sp3", "type": "text", "x": 360, "y": 164, "label": "표준 라이브러리: 원래 Python", "size": 18}], "note": "가상 환경의 python은 시작할 때 옆의 pyvenv.cfg 파일을 보고 `sys.prefix` 값을 .venv로 정해요. 패키지는 **.venv 안**에서, 표준 라이브러리는 원래 Python에서 읽어요."}, {"title": "pip install", "remove": ["sp0", "sp1", "sp2", "sp3"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ python -m pip install ./hello_pkg", "tone": "red", "size": 20}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools · hello", "size": 18, "tone": "red"}, {"id": "t6", "type": "text", "x": 24, "y": 254, "label": "    pyvenv.cfg", "size": 18, "tone": "ink"}], "note": "pip은 지금 실행한 python의 site-packages에 설치해요. 연습용 패키지(hello)가 ==.venv 안에만== 들어갔어요.", "guess": {"ask": "원래 python(/usr/bin/python3)으로 import hello를 하면?", "choices": ["잘 돼요", "ModuleNotFoundError"], "answer": ["ModuleNotFoundError"]}}, {"title": "원래 python", "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ /usr/bin/python3 -c \"import hello\"", "tone": "red", "size": 20}, {"id": "t5", "type": "text", "x": 24, "y": 224, "label": "      pip · setuptools · hello", "size": 18, "tone": "ink"}, {"id": "r1", "type": "text", "x": 360, "y": 74, "label": ".venv/bin/python →", "size": 18}, {"id": "r1b", "type": "text", "x": 376, "y": 104, "label": "import hello → 돼요", "size": 18, "tone": "blue"}, {"id": "r2", "type": "text", "x": 360, "y": 144, "label": "/usr/bin/python3 →", "size": 18}, {"id": "r2b", "type": "text", "x": 376, "y": 174, "label": "ModuleNotFoundError", "size": 18, "tone": "red"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "원래 Python: /usr/bin/python3 3.9.6, 공용 site-packages", "tone": "red", "size": 18}], "note": "가상 환경의 python은 hello를 찾고, 원래 python은 **ModuleNotFoundError**를 내요. ==어느 python을 실행했나==가 어느 패키지를 쓰는지 정해요."}, {"title": "목록 남기기", "remove": ["r1", "r1b", "r2", "r2b"], "add": [{"id": "cmd", "type": "text", "x": 24, "y": 30, "label": "$ pip freeze > requirements.txt", "tone": "red", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 134, "label": "  .venv/", "size": 18, "tone": "gray"}, {"id": "req", "type": "text", "x": 24, "y": 284, "label": "  requirements.txt: hello-pkg==1.0", "size": 18, "tone": "red"}, {"id": "c1", "type": "text", "x": 360, "y": 74, "label": "커밋해요: main.py,", "size": 18, "tone": "blue"}, {"id": "c1b", "type": "text", "x": 360, "y": 100, "label": "   requirements.txt", "size": 18, "tone": "blue"}, {"id": "c2", "type": "text", "x": 360, "y": 134, "label": "커밋 안 해요: .venv/", "size": 18, "tone": "gray"}, {"id": "c3", "type": "text", "x": 360, "y": 160, "label": "   (목록으로 다시 만들어요)", "size": 18, "tone": "gray"}, {"id": "sys", "type": "box", "x": 24, "y": 340, "w": 592, "h": 64, "label": "원래 Python: /usr/bin/python3 3.9.6, 공용 site-packages", "tone": "ink", "size": 18}], "note": "`pip freeze` 명령으로 설치한 버전 목록을 남겨요. 목록 파일은 커밋하고, `.venv` 폴더는 커밋하지 않고 목록으로 다시 만들어요."}]}
```
:::

빨간색이 이번 명령으로 바뀐 곳이에요. 왼쪽은 프로젝트 폴더, 오른쪽은 그 순간 무엇이 실행되고 무엇을 보는지예요.

같은 일을 코드로 해 봐요. 연습용 패키지를 인터넷 없이 설치하고, 두 python에게 물어요. `sys.prefix` 값이 `sys.base_prefix` 값과 다르면 가상 환경 안이에요(venv 공식 문서).

```python
import os, subprocess, sys, tempfile, venv
d = os.path.join(tempfile.mkdtemp(), ".venv")
venv.create(d, with_pip=True)                  # python3 -m venv .venv 과 같은 일
vpy = os.path.join(d, "bin", "python")         # 가상 환경의 python
pkg = os.path.join(os.path.dirname(d), "hello_pkg")
os.makedirs(pkg)                               # 연습용 패키지(인터넷 없이 설치해요)
with open(os.path.join(pkg, "setup.py"), "w") as f:
    f.write("from setuptools import setup\nsetup(name='hello-pkg', version='1.0', py_modules=['hello'])\n")
with open(os.path.join(pkg, "hello.py"), "w") as f:
    f.write("def hi():\n    return '안녕'\n")
subprocess.run([vpy, "-m", "pip", "install", "-q", "--no-index", "--disable-pip-version-check", pkg],
               check=True, capture_output=True)
ask = ("import sys\nprint('  가상 환경 안인가요?', sys.prefix != sys.base_prefix)\n"
       "try:\n    import hello\n    print('  import hello →', hello.hi())\n"
       "except ModuleNotFoundError as e:\n    print('  import hello →', e)\n")
for name, py in [("가상 환경의 python", vpy), ("원래 python", sys.executable)]:
    print(name)
    print(subprocess.run([py, "-c", ask], capture_output=True, text=True).stdout, end="")
print(open(os.path.join(d, "pyvenv.cfg")).read().strip())
```

실행 결과

```text
가상 환경의 python
  가상 환경 안인가요? True
  import hello → 안녕
원래 python
  가상 환경 안인가요? False
  import hello → No module named 'hello'
home = /Library/Developer/CommandLineTools/usr/bin
include-system-site-packages = false
version = 3.9.6
```

## 왜 이렇게 돼요?

1. import는 `sys.path` 목록의 폴더를 앞에서부터 봐요(모듈과 import 페이지).
2. 가상 환경의 python은 원래 python을 가리키는 링크예요. 그런데 시작할 때 옆의 pyvenv.cfg 파일을 보고 `sys.prefix` 값을 .venv로 정해요. 그래서 `sys.path` 목록의 site-packages 칸이 .venv 안을 가리켜요.
3. 표준 라이브러리는 `home` 항목이 가리키는 원래 Python 것을 그대로 써서 가벼워요.
4. 그래서 "어느 python을 실행했나"가 "어느 패키지를 쓰나"를 정해요. activate는 그 python을 편하게 부르게 해 줄 뿐이에요. 공식 문서도 활성화 없이 `.venv/bin/python` 경로로 불러도 된다고 해요.

## 이럴 땐 조심해요

- **`.venv` 폴더는 옮기거나 커밋하지 않아요.** 안의 경로가 만든 위치에 묶여 있어서, 목록 파일만 커밋하고 다른 곳에서는 다시 만들어요.
- **Python 버전은 만든 Python을 따라가요.** 위 pyvenv.cfg의 `version = 3.9.6` 줄이 그 기록이에요.
- **`pip` 명령과 `python` 명령이 서로 다른 Python을 가리킬 수 있어요.** 이 페이지를 만든 맥에서도 PATH의 `python3` 명령은 따로 설치된 3.8.5를, `/usr/bin/python3` 파일은 3.9.6을 가리켰어요. 그래서 `python -m pip install` 꼴을 권해요. 지금 실행하는 python의 pip이 확실히 불려요.
- **uv는 이 맥에 설치돼 있지 않아 실행해 보지 않았어요.** 공식 문서 기준으로 `uv init`, `uv add 패키지`, `uv run 명령`, `uv venv` 꼴로 쓰고, pyproject.toml 옆의 uv.lock 파일은 커밋하고 .venv 폴더는 커밋하지 않아요. "pip보다 10~100배 빠르다"는 건 문서의 주장이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**가상 환경 없이**

모든 프로젝트가 공용 site-packages 하나를 같이 써요. 한 프로젝트가 버전을 올리면 다른 프로젝트가 깨질 수 있어요.
:::
::: col
**가상 환경으로**

프로젝트마다 .venv 안에 site-packages가 따로 있어요. 목록 파일 하나로 어디서든 같은 버전을 다시 깔 수 있어요.
:::
::::

::: fold
**JavaScript를 안다면**

- Node는 패키지를 **프로젝트 폴더의 node_modules**에 까는 게 기본이에요. 찾을 때도 지금 폴더의 node_modules, 그 위 폴더의 node_modules 순서로 올라가며 봐요.
- 짝을 맞추면 가상 환경의 site-packages ↔ node_modules, requirements.txt와 pyproject.toml ↔ package.json, uv.lock ↔ package-lock.json이에요.
- 같은 점: 목록 파일만 커밋하고 설치 폴더는 다시 만들어요.
- 다른 점: Node는 처음부터 프로젝트별이라 아무것도 안 해도 섞이지 않아요. Python은 아무것도 안 하면 공용 폴더에 섞이니 가상 환경을 **직접** 만들어야 해요.
:::

## 스스로 확인해 봐요

::: check
가상 환경을 활성화하지 않고 그 환경의 패키지를 쓰려면 어떻게 할까요?

그 환경의 python을 경로째 실행해요. `.venv/bin/python my_script.py` 꼴이에요. 활성화는 PATH만 바꾸는 편의 기능이라, 어느 python을 실행했는지가 핵심이에요.
:::

::: check
`pip install` 명령으로 설치했는데 `python` 명령으로 실행하면 ModuleNotFoundError가 나요. 가장 먼저 무엇을 의심할까요?

`pip` 명령과 `python` 명령이 서로 다른 Python(다른 환경)을 가리키는 경우예요. `python -m pip install 패키지` 꼴로 지금 쓰는 python에 설치하고, `python -c "import sys; print(sys.prefix)"` 명령으로 어느 환경인지 확인해요.
:::

::: check
안 보고 다시 해 보기: 새 프로젝트에서 가상 환경을 만들고, 패키지를 설치하고, 다른 사람이 같은 버전을 설치할 수 있게 하는 명령 세 줄을 써 보세요.

`python3 -m venv .venv`, `.venv/bin/python -m pip install 패키지`, `.venv/bin/python -m pip freeze > requirements.txt` 세 줄이에요. 받는 쪽은 가상 환경을 만든 뒤 `python -m pip install -r requirements.txt` 명령을 실행해요.
:::
