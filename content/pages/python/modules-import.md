---
{
  "title": "모듈과 import",
  "titleEn": "Modules · import",
  "summary": "import는 모듈을 한 번만 찾아 실행해 캐시에 두고, 그 모듈 객체에 내 이름을 붙이는 일이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["modules","import","sys-path"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"import m은 모듈 객체에 이름 m을 붙이는 대입이고, from m import x는 지금 x가 가리키는 객체에 내 이름을 하나 더 붙여요. 이름과 객체의 규칙을 알면 모듈 쪽 값이 바뀌어도 내 이름이 그대로인 이유가 보여요."},
    {"to":"javascript/modules-esm-cjs","kind":"contrasts","reason":"JavaScript ESM의 import는 내보낸 변수와 이어진 살아 있는 바인딩이라 바뀐 값이 보이지만, Python의 from import는 그 순간의 객체를 붙잡아요. 두 모듈 시스템이 어디서 갈리는지 비교해 볼 수 있어요."},
    {"to":"python/scope-closure","kind":"related","reason":"모듈 하나가 이름공간 하나라서, 스코프 규칙(LEGB)의 G(전역)는 프로그램 전체가 아니라 그 모듈의 이름공간이에요. 다른 모듈의 전역 이름에 왜 m.x로만 닿는지 스코프와 클로저에서 이어 볼 수 있어요."},
    {"to":"python/venv-packages","kind":"then","reason":"import가 모듈을 찾는 곳은 sys.path 목록이고, 가상 환경은 그 목록의 site-packages 칸을 프로젝트 전용 폴더로 바꿔요. 프로젝트마다 다른 패키지를 쓰는 방법으로 이어져요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §5 The import system","url":"https://docs.python.org/3/reference/import.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Tutorial, §6 Modules","url":"https://docs.python.org/3/tutorial/modules.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"__main__ — Top-level code environment","url":"https://docs.python.org/3/library/__main__.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

코드를 여러 파일로 나누면 궁금한 게 생겨요. 다른 파일의 함수는 어떻게 쓸까요? 두 번 import하면 파일이 두 번 실행될까요? `from m import x` 꼴로 가져온 값은 왜 안 바뀔까요? 공부용 파일을 `random.py`라는 이름으로 저장했더니 왜 표준 모듈이 망가질까요?

이 질문들의 답은 모두 import가 밟는 **정해진 순서 하나**에서 나와요. 이 페이지에서 그 순서를 한 칸씩 따라가 봐요.

## 이름부터 알고 가요

- **모듈(module)**: `.py` 파일 하나를 실행해서 만든 객체예요. 파일의 최상위 이름이 모듈의 속성(attribute)이 돼요.
- **패키지(package)**: 모듈을 담은 폴더예요. `import a.b` 꼴처럼 점으로 들어가요.
- **이름공간(namespace)**: "이름 → 객체"를 적어 둔 표예요. 모듈마다 하나씩 있어요.
- **`sys.modules` 캐시(cache)**: 이미 불러온 모듈을 담아 두는 dict예요. 모듈 이름 → 모듈 객체.
- **`sys.path` 목록**: 모듈 파일을 찾을 폴더 목록이에요. 맨 앞은 실행한 파일이 있는 폴더예요.
- **`__name__` 변수**: 모듈의 이름이에요. 직접 실행한 파일에서는 `"__main__"` 문자열이고, import된 파일에서는 모듈 이름이에요.

비유하면 도서관 대출이에요. 먼저 내 책상(캐시)에 이미 빌려 온 책이 있는지 보고, 없으면 서가 목록(`sys.path`)을 앞에서부터 훑어 처음 나온 책을 빌려 와요. 같은 책을 또 찾으면 책상 위의 그 책을 그대로 써요.

## 한 칸씩 따라가 봐요

임시 폴더에 `counter.py` 파일을 만들고 세 번 가져와요. 처음에는 캐시에 counter가 없고, 내 이름공간에도 counter라는 이름이 없어요.

```python
import os, sys, tempfile
d = tempfile.mkdtemp()
with open(os.path.join(d, "counter.py"), "w") as f:
    f.write('print("  counter.py 실행, __name__ =", __name__)\n'
            'count = 0\n'
            'def bump():\n'
            '    global count\n'
            '    count += 1\n')
sys.path.append(d)                       # 이 폴더도 찾게 해요(목록 맨 뒤)
print("처음:", "counter" in sys.modules)
import counter
import counter as again                  # 두 번째: 실행하지 않아요
from counter import count, bump
print(counter is again, "counter" in sys.modules)
bump(); bump()
print(counter.count, count)
```

실행 결과

```text
처음: False
  counter.py 실행, __name__ = counter
True True
2 0
```

::: sketch
```json
{"caption": "import counter가 캐시를 보고, sys.path를 차례로 찾고, 한 번만 실행해 이름을 붙이기까지", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "처음", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "import counter 직전", "tone": "mute", "size": 20}, {"id": "hns", "type": "text", "x": 24, "y": 66, "label": "내 이름공간", "tone": "mute", "size": 18}, {"id": "hsm", "type": "text", "x": 344, "y": 66, "label": "sys.modules (캐시)", "tone": "mute", "size": 18}, {"id": "hsp", "type": "text", "x": 344, "y": 166, "label": "sys.path (앞에서부터 찾아요)", "tone": "mute", "size": 18}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter 없음", "tone": "ink", "size": 18}, {"id": "p0", "type": "text", "x": 344, "y": 196, "label": "① 실행한 파일의 폴더", "tone": "ink", "size": 18}, {"id": "p1", "type": "text", "x": 344, "y": 226, "label": "② python39.zip", "tone": "ink", "size": 18}, {"id": "p2", "type": "text", "x": 344, "y": 256, "label": "③ lib/python3.9 (표준)", "tone": "ink", "size": 18}, {"id": "p3", "type": "text", "x": 344, "y": 286, "label": "④ lib-dynload", "tone": "ink", "size": 18}, {"id": "p4", "type": "text", "x": 344, "y": 316, "label": "⑤ site-packages", "tone": "ink", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ 임시 폴더 d", "tone": "ink", "size": 18}], "note": "아직 아무것도 import하지 않았어요. 캐시(`sys.modules`)에 counter가 없고, 내 이름공간에도 counter라는 이름이 없어요. 오른쪽 아래는 이 맥의 실제 `sys.path` 목록이에요.", "guess": {"ask": "import counter가 가장 먼저 볼 곳은?", "choices": ["sys.path 목록", "sys.modules 캐시"], "answer": ["sys.modules 캐시"]}}, {"title": "캐시 확인", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "import counter", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter 없음", "tone": "red", "size": 18}], "note": "import는 먼저 **캐시**부터 봐요. `sys.modules` dict에 counter가 ==없어요==. 그러니 파일을 찾아야 해요."}, {"title": "sys.path 찾기", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter 없음", "tone": "ink", "size": 18}, {"id": "p0", "type": "text", "x": 344, "y": 196, "label": "① 실행한 파일의 폴더  ✗", "tone": "gray", "size": 18}, {"id": "p1", "type": "text", "x": 344, "y": 226, "label": "② python39.zip  ✗", "tone": "gray", "size": 18}, {"id": "p2", "type": "text", "x": 344, "y": 256, "label": "③ lib/python3.9 (표준)  ✗", "tone": "gray", "size": 18}, {"id": "p3", "type": "text", "x": 344, "y": 286, "label": "④ lib-dynload  ✗", "tone": "gray", "size": 18}, {"id": "p4", "type": "text", "x": 344, "y": 316, "label": "⑤ site-packages  ✗", "tone": "gray", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ 임시 폴더 d  ✓ counter.py", "tone": "red", "size": 18}], "note": "`sys.path` 목록을 **앞에서부터** 한 칸씩 봐요. ①~⑤에는 counter.py가 없고, 맨 뒤에 붙인 ⑥에서 찾았어요. ==먼저 찾은 곳에서 멈춰요==."}, {"title": "등록하고 실행", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → 모듈", "tone": "red", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ 임시 폴더 d  ✓ counter.py", "tone": "ink", "size": 18}, {"id": "mod", "type": "box", "x": 174, "y": 92, "w": 158, "h": 118, "tone": "red"}, {"id": "modt", "type": "text", "x": 186, "y": 114, "label": "모듈 counter", "size": 18, "tone": "red"}, {"id": "modc", "type": "text", "x": 186, "y": 150, "label": "count → 0", "size": 18, "tone": "ink"}, {"id": "modb", "type": "text", "x": 186, "y": 184, "label": "bump → 함수", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 404, "label": "출력: counter.py 실행 (한 번)", "tone": "red", "size": 18}], "note": "새 **모듈 객체**를 만들어 캐시에 먼저 등록하고, counter.py를 ==위에서부터 한 번== 실행해요. 파일의 최상위 이름(count, bump)이 모듈의 속성이 돼요."}, {"title": "이름 붙이기", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → 모듈", "tone": "ink", "size": 18}, {"id": "mod", "type": "box", "x": 174, "y": 92, "w": 158, "h": 118, "tone": "ink"}, {"id": "modt", "type": "text", "x": 186, "y": 114, "label": "모듈 counter", "size": 18, "tone": "ink"}, {"id": "out", "type": "text", "x": 24, "y": 404, "label": "출력: counter.py 실행 (한 번)", "tone": "ink", "size": 18}, {"id": "tc", "type": "box", "x": 24, "y": 96, "w": 92, "h": 38, "label": "counter", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ac", "type": "arrow", "x": 118, "y": 115, "x2": 170, "y2": 128, "tone": "red"}], "note": "마지막으로 내 이름공간에 이름표(**counter**)를 붙여 그 모듈을 가리키게 해요. import도 결국 대입이에요.", "guess": {"ask": "import counter as again을 하면 counter.py가 또 실행될까요?", "choices": ["또 실행돼요", "실행 안 해요"], "answer": ["실행 안 해요"]}}, {"title": "두 번째 import", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "import counter as again", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → 모듈", "tone": "blue", "size": 18}, {"id": "ac", "type": "arrow", "x": 118, "y": 115, "x2": 170, "y2": 128, "tone": "ink"}, {"id": "ta", "type": "box", "x": 24, "y": 158, "w": 92, "h": 38, "label": "again", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "aa", "type": "arrow", "x": 118, "y": 177, "x2": 170, "y2": 172, "tone": "red"}], "note": "이번엔 캐시에 ==있어요==. 파일을 찾지도, 실행하지도 않고 **같은 모듈**에 이름표(again)만 하나 더 붙여요."}, {"title": "from import", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "from counter import count, bump", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → 모듈", "tone": "ink", "size": 18}, {"id": "aa", "type": "arrow", "x": 118, "y": 177, "x2": 170, "y2": 172, "tone": "ink"}, {"id": "tn", "type": "box", "x": 24, "y": 262, "w": 92, "h": 38, "label": "count", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "zero", "type": "circle", "x": 226, "y": 281, "r": 24, "label": "0", "tone": "red", "size": 20}, {"id": "an", "type": "arrow", "x": 118, "y": 281, "x2": 198, "y2": 281, "tone": "red"}, {"id": "tb", "type": "box", "x": 24, "y": 322, "w": 92, "h": 38, "label": "bump", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 128, "y": 341, "label": "→ 모듈 속 그 함수", "tone": "red", "size": 18}], "note": "from import는 모듈 안의 이름이 **지금** 가리키는 객체에 내 이름표를 붙여요. 내 이름표(count)는 정수 0을, bump는 같은 함수를 가리켜요.", "guess": {"ask": "bump()를 두 번 부르면 내 이름표(count)가 가리키는 값은?", "choices": ["0", "2"], "answer": ["0"]}}, {"title": "bump() 두 번", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "bump(); bump()", "tone": "red", "size": 20}, {"id": "modc", "type": "text", "x": 186, "y": 150, "label": "count → 2", "size": 18, "tone": "red"}, {"id": "zero", "type": "circle", "x": 226, "y": 281, "r": 24, "label": "0", "tone": "ink", "size": 20}, {"id": "an", "type": "arrow", "x": 118, "y": 281, "x2": 198, "y2": 281, "tone": "ink"}, {"id": "bt", "type": "text", "x": 128, "y": 341, "label": "→ 모듈 속 그 함수", "tone": "ink", "size": 18}], "note": "bump()는 **모듈 안의** count를 1, 2로 옮겨요. 정수는 불변이라 새 객체로 이름만 옮겨 가요. 내 이름표(count)는 ==여전히 0==이에요."}]}
```
:::

빨간색이 이번 단계에서 바뀐 곳이고, 회색 ✗는 찾아봤지만 파일이 없던 폴더예요. 파란 칸은 내 이름표예요.

"실행" 줄은 한 번만 나왔어요. 그리고 모듈 속성(`counter.count`)은 2인데 내 이름(count)은 0이에요.

## 왜 이렇게 돼요?

1. **캐시하는 이유**: import할 때마다 다시 실행하면 느리고, 모듈 안의 상태(count)가 import마다 새로 생겨 파일마다 다른 값을 보게 돼요. 그래서 첫 import에서 캐시에 넣고, 그 뒤로는 같은 객체를 줘요.
2. **실행하기 전에 먼저 등록하는 이유**: 모듈 코드가 돌고 돌아 자기 자신을 다시 import할 수 있어서예요. 공식 문서도 미리 등록해 두면 끝없는 되풀이와 중복 실행을 막는다고 설명해요.
3. **from import가 옛 값을 보는 이유**: `from counter import count` 줄은 "지금 counter.count가 가리키는 객체(0)에 내 이름 count를 붙여요"라는 뜻이에요. 그 뒤 모듈 안의 `count += 1` 줄은 정수가 불변이라 **모듈의 이름만** 새 객체로 옮겨요.
4. **`if __name__ == "__main__":` 줄을 쓰는 이유**: 직접 실행할 때만 돌아야 할 코드(테스트, 입력 읽기)를 import할 때는 건너뛰게 해요.

## 이럴 땐 조심해요

- **표준 모듈과 같은 파일 이름**: `sys.path` 목록의 맨 앞이 실행한 파일의 폴더라서, 그 폴더의 `random.py` 파일이 표준 random 모듈보다 먼저 찾아져요. 아래에서 `random.randint` 함수가 사라졌어요. 공부용 파일을 heapq.py, bisect.py 같은 이름으로 저장하지 마세요.

```python
import os, subprocess, sys, tempfile
d = tempfile.mkdtemp()
with open(os.path.join(d, "random.py"), "w") as f:
    f.write("print('내가 만든 random.py가 불렸어요')\n")
with open(os.path.join(d, "main.py"), "w") as f:
    f.write("import random\nprint(hasattr(random, 'randint'))\nprint(__name__)\n")
r = subprocess.run([sys.executable, "main.py"], cwd=d, capture_output=True, text=True)
print(r.stdout + r.stderr)
```

실행 결과

```text
내가 만든 random.py가 불렸어요
False
__main__
```

- **최신 값이 필요하면** from import 대신 `import counter` 줄로 모듈을 가져오고, 쓸 때마다 `counter.count` 꼴로 모듈을 거쳐 읽어요.
- **순환 import(circular import)**: 두 모듈(a.py, b.py)이 서로를 import하면 한쪽은 아직 끝까지 실행되지 않은 모듈을 받아요. 그때 아직 없는 이름을 읽으면 ImportError나 AttributeError가 나요.
- **파일을 고친 뒤 다시 import해도 바뀌지 않아요.** 캐시 때문이에요. 대화형 환경에서는 `importlib.reload` 함수를 써요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**`import counter`**

내 이름표 하나(counter)를 모듈 객체에 붙여요. `counter.count` 꼴로 읽을 때마다 모듈 안의 지금 값을 봐요.
:::
::: col
**`from counter import count`**

모듈 안의 이름이 그 순간 가리키던 객체에 내 이름표(count)를 붙여요. 모듈 쪽 이름이 나중에 옮겨 가도 내 이름표는 따라가지 않아요.
:::
::::

::: fold
**JavaScript를 안다면**

- 같은 점: Node도 모듈을 한 번만 실행하고 캐시해요. 두 번 import해도 같은 모듈 객체를 써요.
- 다른 점: ESM의 `import { count }` 문은 내보낸 변수와 이어진 **살아 있는 바인딩(live binding)**이에요. 같은 counter를 ESM으로 만들어 Node 26에서 돌리니 bump 두 번 뒤 `count` 값이 2였어요. Python의 from import는 0이었죠.
- CommonJS의 `const { count } = require(...)` 꼴은 그 순간 값을 복사해서, Python처럼 0에 머물렀어요.
- 찾는 곳: Node는 `node_modules` 폴더를 위로 올라가며 찾고, Python은 `sys.path` 목록을 앞에서부터 봐요.
:::

## 스스로 확인해 봐요

::: check
두 파일에서 각각 `import counter` 줄을 실행하면 counter.py 안의 print는 몇 번 실행될까요?

한 번이에요. 첫 import가 `sys.modules` 캐시에 모듈을 등록하고, 두 번째부터는 등록된 객체를 그대로 받아요.
:::

::: check
`from counter import count` 줄 뒤에 `counter.bump()` 호출을 해도 내 이름(count)이 그대로인 이유를 이름표 그림으로 설명해 보세요.

내 이름 count는 import 순간의 정수 객체 0에 붙었어요. bump는 모듈 이름공간의 이름 count를 새 정수 객체로 옮길 뿐이고, 내 이름공간의 이름은 건드리지 않아요.
:::

::: check
안 보고 다시 해 보기: 직접 실행할 때만 `solve()` 함수를 부르고, import할 때는 부르지 않는 파일의 마지막 두 줄을 써 보세요.

`if __name__ == "__main__":` 줄 다음에 들여 써서 `solve()` 호출을 둬요. 직접 실행하면 `__name__` 값이 `"__main__"` 문자열이고, import되면 모듈 이름이라 건너뛰어요.
:::
