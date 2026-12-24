---
{
  "title": "Masking personal data: regex, NER and LLMs",
  "summary": "Swap phone numbers, e-mail addresses and names for placeholders before text reaches a model, then restore them in the reply."
}
---
## Why bother?

"People say you mask the phone number, e-mail address and passport number in a support message before sending it to the model. Does an LLM find them, or does a regex?"

The short answer first. Things with **a fixed shape, like a phone number, are found by regular expressions**. Things with **no shape, like a name, are found by a named entity recognition model**. You can ask an LLM too, but it usually comes last. This page is about why.

Personal data leaks from an LLM app in four places.

1. **The prompt**: it travels to the model provider's servers.
2. **Logs and traces**: raw requests kept for debugging pile up in storage.
3. **The search index**: chop a document into an index and the numbers inside go in too, then ride along with someone else's question.
4. **The reply**: the model repeats what it was given.

So there are four places to mask: before the model, before the logs, before the index, before the reply. The OWASP Top 10 for LLM Applications (2025) files this risk as LLM02:2025 Sensitive Information Disclosure, and one of the remedies it lists is pattern matching that detects and redacts such content.

The example on the AI gateway page redacted only the log and sent the original to the provider. This page goes further: **mask before sending, and restore in the reply**.

## Names first

- **Personally identifiable information (PII)**: information that lets you tell who a person is. Korean law calls it personal information; the legal wording is quoted further down.
- **Masking**: on this page, the catch-all word for making a found value unreadable. Be careful, because tools use the words differently. In the Presidio documentation, redact means "remove completely from the text", mask means "replace with a given character" and replace means "replace with a desired value". In the LiteLLM documentation, MASK means swapping the value for a placeholder such as `<PERSON>`.
- **Placeholder**: a marker put where the value was. Here it looks like `{{PHONE_1}}`.
- **Mapping table**: the list of which placeholder stood for which value.
- **Pseudonymization**: changing data so that nobody can tell who it is without extra information. **Anonymization** goes further: nobody can tell even with other information.
- **Regular expression (regex)**: in the words of the Python documentation, an expression that "specifies a set of strings that matches it". You write down a shape such as "010, four digits, four digits".
- **Named entity recognition (NER)**: finding the names of people, places and organizations in a sentence and labelling them.
- **Precision and recall**: of everything you masked, the share that really needed it; of everything that needed masking, the share you actually masked.

It is like a news programme calling its source "Mr A". Viewers can follow Mr A's story to the end, but only the producers, who hold the list, know who Mr A is. That list is the mapping table.

## Where we start

A support message from a customer. The person and every value are invented.

> Hello, this is Hong Gildong. I need to move my booking because of back treatment. Call me on 010-1234-5678, or write to gildong@example.com. My passport is M12345678. Texts to 010-1234-5678 are fine too.

The mapping table is empty. There are five regex rules, run from the top. Their shapes were chosen for this page.

| Tag | Shape it looks for |
|---|---|
| `EMAIL` | characters, @, characters, a dot, two or more letters |
| `PHONE` | starts with 010, 011 or 016 to 019, then 3 or 4 digits, then 4 digits (aimed at mobile numbers) |
| `PHONE_INTL` | a phone number that starts with + and a country code |
| `PASSPORT` | 1 or 2 capital letters and 7 or 8 digits |
| `RRN` | the shape of a Korean resident registration number (6 digits, a hyphen, 7 digits starting with 1 to 8) |

## Step by step

The rule is this. **Swap each found value for a placeholder made of a tag and a number, and write one row in the mapping table. If the value is already in the table, reuse its placeholder. Send out only the masked text, and swap the placeholders in the reply back using the table.**

::: sketch
```json
{"caption": "A message is masked rule by rule, only the masked text goes to the model, and the reply is restored", "kind": "frames", "width": 720, "height": 560, "frames": [{"title": "start", "add": [{"id": "mh", "type": "text", "x": 24, "y": 26, "label": "the customer's message (all values invented)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 24, "y": 58, "label": "Hello, this is Hong Gildong.", "size": 19}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "I need to move my booking because of back treatment.", "size": 19}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on 010-1234-5678, or write to gildong@example.com.", "size": 19}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "My passport is M12345678.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "Texts to 010-1234-5678 are fine too.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "five regex rules run one after another", "size": 18, "tone": "mute"}, {"id": "sep", "type": "line", "x": 24, "y": 240, "x2": 696, "y2": 240, "tone": "mute"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "mapping table (stays on our side)", "size": 18, "tone": "mute"}, {"id": "t_empty", "type": "text", "x": 24, "y": 294, "label": "(empty so far)", "size": 18, "tone": "mute"}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "masked message", "size": 19, "tone": "mute"}, {"id": "go", "type": "arrow", "x": 189, "y": 456, "x2": 512, "y2": 456, "tone": "mute"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "outside model", "size": 19, "tone": "mute"}], "note": "The customer's message, five sentences. It holds a name, a phone number (twice), an e-mail address, a passport-style number and a health remark. All of it is invented. The mapping table is empty.", "guess": {"ask": "What goes where the e-mail rule finds a match?", "choices": ["{{EMAIL_1}}", "nothing", "stars (***)"], "answer": ["{{EMAIL_1}}"]}}, {"title": "e-mail rule", "remove": ["t_empty"], "add": [{"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on 010-1234-5678, or write to {{EMAIL_1}}.", "size": 19, "tone": "red"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "EMAIL rule: 1 found", "size": 18, "tone": "red"}, {"id": "t0", "type": "text", "x": 24, "y": 294, "label": "{{EMAIL_1}} = gildong@example.com", "size": 19, "tone": "red"}], "note": "The first rule (`EMAIL`) finds 1 e-mail address and swaps it for a placeholder, `{{EMAIL_1}}`. The mapping table gets ==one row==. Without that row there is no way back later.", "guess": {"ask": "The phone number appears twice. How many new rows?", "choices": ["1 row", "2 rows"], "answer": ["1 row"]}}, {"title": "mobile rule", "add": [{"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on {{PHONE_1}}, or write to {{EMAIL_1}}.", "size": 19, "tone": "red"}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "Texts to {{PHONE_1}} are fine too.", "size": 19, "tone": "red"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "PHONE rule: 2 found, 1 distinct value", "size": 18, "tone": "red"}, {"id": "t0", "type": "text", "x": 24, "y": 294, "label": "{{EMAIL_1}} = gildong@example.com", "size": 19}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19, "tone": "red"}], "note": "The second rule (`PHONE`) finds 2 phone numbers. Both are the same value, so they share ==one placeholder==, `{{PHONE_1}}`, and the table grows by only 1 row. The model will know the two numbers match, and nothing else."}, {"title": "the other three rules", "add": [{"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on {{PHONE_1}}, or write to {{EMAIL_1}}.", "size": 19}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "My passport is {{PASSPORT_1}}.", "size": 19, "tone": "red"}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "Texts to {{PHONE_1}} are fine too.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "PHONE_INTL 0 · PASSPORT 1 · RRN 0", "size": 18, "tone": "red"}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19}, {"id": "t2", "type": "text", "x": 24, "y": 350, "label": "{{PASSPORT_1}} = M12345678", "size": 19, "tone": "red"}], "note": "The last three rules run: `PHONE_INTL` 0, `PASSPORT` 1, `RRN` 0. The passport-style number becomes `{{PASSPORT_1}}`. That is all regex can do here.", "guess": {"ask": "Every regex rule has run. What is still there?", "choices": ["nothing", "only the name", "name and health remark"], "answer": ["name and health remark"]}}, {"title": "what regex left", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "Hello, this is Hong Gildong.", "size": 19, "tone": "red"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "I need to move my booking because of back treatment.", "size": 19, "tone": "red"}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "My passport is {{PASSPORT_1}}.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "no fixed shape, so still here: Hong Gildong · back treatment", "size": 18, "tone": "red"}, {"id": "t2", "type": "text", "x": 24, "y": 350, "label": "{{PASSPORT_1}} = M12345678", "size": 19}], "note": "All five rules have run, yet the **name** and the **health remark** are still there. Neither has a fixed shape, so there is nothing for a regex to describe."}, {"title": "NER", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "Hello, this is {{PERSON_1}}.", "size": 19, "tone": "red"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "I need to move my booking because of back treatment.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "NER: PERSON 1 found → Hong Gildong", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = Hong Gildong", "size": 19, "tone": "red"}, {"id": "nh", "type": "text", "x": 430, "y": 264, "label": "token · label (by hand)", "size": 18, "tone": "mute"}, {"id": "k0", "type": "text", "x": 430, "y": 290, "label": "Hello", "size": 18}, {"id": "l0", "type": "text", "x": 560, "y": 290, "label": "O", "size": 18, "tone": "mute"}, {"id": "k1", "type": "text", "x": 430, "y": 311, "label": ",", "size": 18}, {"id": "l1", "type": "text", "x": 560, "y": 311, "label": "O", "size": 18, "tone": "mute"}, {"id": "k2", "type": "text", "x": 430, "y": 332, "label": "this", "size": 18}, {"id": "l2", "type": "text", "x": 560, "y": 332, "label": "O", "size": 18, "tone": "mute"}, {"id": "k3", "type": "text", "x": 430, "y": 353, "label": "is", "size": 18}, {"id": "l3", "type": "text", "x": 560, "y": 353, "label": "O", "size": 18, "tone": "mute"}, {"id": "k4", "type": "text", "x": 430, "y": 374, "label": "Hong", "size": 18, "tone": "red"}, {"id": "l4", "type": "text", "x": 560, "y": 374, "label": "B-PERSON", "size": 18, "tone": "red"}, {"id": "k5", "type": "text", "x": 430, "y": 395, "label": "Gildong", "size": 18, "tone": "red"}, {"id": "l5", "type": "text", "x": 560, "y": 395, "label": "I-PERSON", "size": 18, "tone": "red"}, {"id": "k6", "type": "text", "x": 430, "y": 416, "label": ".", "size": 18}, {"id": "l6", "type": "text", "x": 560, "y": 416, "label": "O", "size": 18, "tone": "mute"}], "note": "Names are a job for named entity recognition. Each token gets a label, and a begin label (`B-PERSON`) plus the inside label after it (`I-PERSON`) form one span. ==These labels were assigned by hand to show the format; they are not a model's output.== The span becomes `{{PERSON_1}}`.", "guess": {"ask": "What goes to the outside model?", "choices": ["masked text and table", "masked text only"], "answer": ["masked text only"]}}, {"title": "only masked text goes out", "remove": ["nh", "k0", "l0", "k1", "l1", "k2", "l2", "k3", "l3", "k4", "l4", "k5", "l5", "k6", "l6"], "add": [{"id": "mh", "type": "text", "x": 24, "y": 26, "label": "masked message", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 24, "y": 58, "label": "Hello, this is {{PERSON_1}}.", "size": 19, "tone": "blue"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "I need to move my booking because of back treatment.", "size": 19, "tone": "blue"}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on {{PHONE_1}}, or write to {{EMAIL_1}}.", "size": 19, "tone": "blue"}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "My passport is {{PASSPORT_1}}.", "size": 19, "tone": "blue"}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "Texts to {{PHONE_1}} are fine too.", "size": 19, "tone": "blue"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "going out unmasked: back treatment", "size": 18, "tone": "red"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "mapping table (not sent)", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = Hong Gildong", "size": 19}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "masked message", "size": 19, "tone": "blue"}, {"id": "go", "type": "arrow", "x": 189, "y": 456, "x2": 512, "y2": 456, "tone": "blue"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "outside model", "size": 19, "tone": "blue"}], "note": "Only the masked text goes to the outside model. ==The mapping table is not sent.== But \"back treatment\" goes out unmasked: none of the five rules caught it, and it is not a person's name."}, {"title": "the model's reply", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "Hello, this is {{PERSON_1}}.", "size": 19}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "I need to move my booking because of back treatment.", "size": 19}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "Call me on {{PHONE_1}}, or write to {{EMAIL_1}}.", "size": 19}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "My passport is {{PASSPORT_1}}.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "Texts to {{PHONE_1}} are fine too.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "the model never saw the real values", "size": 18, "tone": "red"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "mapping table (stays on our side)", "size": 18, "tone": "mute"}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "masked message", "size": 19, "tone": "mute"}, {"id": "go", "type": "arrow", "x": 189, "y": 456, "x2": 512, "y2": 456, "tone": "mute"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "outside model", "size": 19, "tone": "mute"}, {"id": "rep", "type": "text", "x": 24, "y": 500, "label": "reply: {{PERSON_1}}, we'll call {{PHONE_1}} tomorrow.", "size": 19, "tone": "red"}], "note": "The model's reply comes back (this reply is invented). The model never saw the real values, so its reply still carries ==the placeholders==.", "guess": {"ask": "Who swaps the reply's placeholders back?", "choices": ["the outside model", "us, with the table"], "answer": ["us, with the table"]}}, {"title": "restore", "add": [{"id": "status", "type": "text", "x": 24, "y": 218, "label": "2 placeholders restored from the table", "size": 18, "tone": "blue"}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19, "tone": "blue"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = Hong Gildong", "size": 19, "tone": "blue"}, {"id": "rep", "type": "text", "x": 24, "y": 500, "label": "reply: {{PERSON_1}}, we'll call {{PHONE_1}} tomorrow.", "size": 19}, {"id": "res", "type": "text", "x": 24, "y": 530, "label": "restored: Hong Gildong, we'll call 010-1234-5678 tomorrow.", "size": 19, "tone": "blue"}], "note": "On our side, where the table lives, 2 placeholders are swapped back for the real values. The customer reads a reply with their own name and number. The outside model never saw either."}]}
```
:::

Red marks what just changed; blue marks the text that went out and the restored reply. The table in the middle is the mapping table, and it stays on our side to the end. The token labels in the sixth frame were assigned by me, by hand, to show the format. They are not a model's output.

The text and the table in the picture are what the code below really printed. It uses the standard library only.

```python
import re

# Rules that only find things with a fixed shape. They run from the top.
RULES = [
    ("EMAIL", re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")),
    ("PHONE", re.compile(r"(?<!\d)01[016789][- ]?\d{3,4}[- ]?\d{4}(?!\d)")),
    ("PHONE_INTL", re.compile(r"\+\d{1,3}[- ]?\d{1,4}(?:[- ]?\d{2,4}){2,3}")),
    ("PASSPORT", re.compile(r"(?<![A-Za-z0-9])[A-Z]{1,2}\d{7,8}(?![A-Za-z0-9])")),
    ("RRN", re.compile(r"(?<!\d)\d{6}-?[1-8]\d{6}(?!\d)")),
]

def placeholder(tag, value, table):
    for ph, (t, v) in table.items():
        if (t, v) == (tag, value):          # same value, same placeholder
            return ph
    n = sum(1 for t, _ in table.values() if t == tag) + 1
    ph = "{{%s_%d}}" % (tag, n)
    table[ph] = (tag, value)
    return ph

def mask(text, table):
    for tag, rule in RULES:
        text = rule.sub(lambda m: placeholder(tag, m.group(), table), text)
    return text

def spans_from_bio(text, tokens, labels):   # token labels → (tag, start, end)
    spans, pos, cur = [], 0, None
    for tok, lab in zip(tokens, labels):
        start = text.index(tok, pos)
        pos = start + len(tok)
        if lab.startswith("B-"):
            cur = [lab[2:], start, pos]
            spans.append(cur)
        elif lab.startswith("I-") and cur:
            cur[2] = pos
        else:
            cur = None
    return spans

def mask_spans(text, spans, table):
    for tag, start, end in sorted(spans, key=lambda s: -s[1]):   # replace from the back
        text = text[:start] + placeholder(tag, text[start:end], table) + text[end:]
    return text

def restore(text, table):
    for ph, (_, value) in table.items():
        text = text.replace(ph, value)
    return text

message = ("Hello, this is Hong Gildong. I need to move my booking because of back treatment. "
           "Call me on 010-1234-5678, or write to gildong@example.com. "
           "My passport is M12345678. Texts to 010-1234-5678 are fine too.")
table = {}
step1 = mask(message, table)
print("1)", step1)

# Labels assigned by a person, by hand. They are not the output of an NER model.
tokens = ["Hello", ",", "this", "is", "Hong", "Gildong", "."]
labels = ["O", "O", "O", "O", "B-PERSON", "I-PERSON", "O"]
spans = spans_from_bio(step1, tokens, labels)
print("2)", spans)
step2 = mask_spans(step1, spans, table)
print("3)", step2)
for ph, (tag, value) in table.items():
    print("  ", ph, "=", value)

reply = "{{PERSON_1}}, we'll call {{PHONE_1}} tomorrow."   # an invented model reply
print("4)", restore(reply, table))
```

Output

```text
1) Hello, this is Hong Gildong. I need to move my booking because of back treatment. Call me on {{PHONE_1}}, or write to {{EMAIL_1}}. My passport is {{PASSPORT_1}}. Texts to {{PHONE_1}} are fine too.
2) [['PERSON', 15, 27]]
3) Hello, this is {{PERSON_1}}. I need to move my booking because of back treatment. Call me on {{PHONE_1}}, or write to {{EMAIL_1}}. My passport is {{PASSPORT_1}}. Texts to {{PHONE_1}} are fine too.
   {{EMAIL_1}} = gildong@example.com
   {{PHONE_1}} = 010-1234-5678
   {{PASSPORT_1}} = M12345678
   {{PERSON_1}} = Hong Gildong
4) Hong Gildong, we'll call 010-1234-5678 tomorrow.
```

"Back treatment" is still there at the end. A health remark has no shape, and it is not a person's name either.

## Who does the finding? Regex, NER, an LLM

**A regular expression** looks at shape and nothing else. It is fast and gives the same answer for the same text every time. In return it cannot see things with no shape (names, an address written out in a sentence) or a shape written differently ("zero one zero…").

**A named entity recognition model** is the answer to the second question: "Is it an LLM, or a small language-processing model?" It is usually **a much smaller model that does only this job**.

- What it does: the Hugging Face documentation calls putting one label on each token of a sentence token classification, and names NER as one of its most common tasks. The model does not write text; it picks one label from a fixed list.
- The labels: in that documentation's notation there are three kinds, the beginning of an entity (`B-`), a token inside the same entity (`I-`) and a token that belongs to no entity (`O`). The spaCy documentation calls this the IOB scheme. You will also meet the name BIO, the same letters in another order, but I could not confirm that name in the documents opened today. In the example above the token "Hong" gets `B-PERSON`, "Gildong" gets `I-PERSON` and every other token gets `O`. Begin and inside are kept apart so that a name split over several tokens can be joined back into one span.
- Size: DistilBERT, the model that documentation fine-tunes as its example, is listed on its model card at 67 million (67M) parameters. Presidio's default is a spaCy model (`en_core_web_lg`), whose 3.8.0 release is 382 MB. The model in the GPT-3 paper has 175 billion parameters, about 2,600 times DistilBERT.
- Limits: it learned from labelled examples, so it misses things and mislabels things. That documentation's own sample output gives both tokens of "San Francisco" a begin label (`B-location`), with scores of 0.66 and 0.47. To be fair, it is a demo model trained for two passes.

**An LLM** can also be told "find the personal data". It reads the surrounding context, so it can point at something like "back treatment". But every call costs time and money, and it may answer differently for the same text. Above all, **you have to send the original text to a model in order to find the data.** The whole point of masking was not to send it to an outside model, so the order is backwards. If you use one, it has to be a model running inside your own boundary. This paragraph is my own reasoning from the structure, not a fact confirmed in a document.

## Why it works

1. **Mask before it leaves.** Text that has gone out cannot be called back. So masking happens at the last door inside our boundary.
2. **Put in a placeholder instead of deleting.** Delete the number and what remains is "Call me on , or write to". A placeholder (`{{PHONE_1}}`) keeps the meaning "a phone number goes here", so the model still understands the sentence.
3. **The same value gets the same number.** The fact that the two phone numbers are one and the same survives. Kong's AI Sanitizer documentation says the same: identical original values receive the same placeholder.
4. **The mapping table stays on our side.** So only we can go back. The LiteLLM documentation describes a setting (`output_parse_pii`) that un-masks the tokens after the model call, and the Kong documentation describes restoring the original request data in the response.
5. **Stack the detectors.** They miss different things. The Presidio documentation says its analyzer uses named entity recognition, regular expressions, rule-based logic and checksums, with context words around the match. In its table, a credit card number is found by "pattern match and checksum" and an e-mail address by "pattern match, context and RFC-822 validation". Each result comes out as a type, a start, an end and a score, and the anonymizer then rewrites those spans.

Presidio used to be a Microsoft-owned project and is now open source maintained by its community. The warning in its documentation is the heart of this topic: because detection is automated, "there is no guarantee that Presidio will find all sensitive information", and so other protections should be used alongside it.

::: why
Masking is two jobs: finding and swapping. Swapping cannot go wrong. Finding is the hard part. So you stack detectors, assume they will still miss something, and keep the next line of defence separately: a provider under contract, limits on who may read logs, and a retention period.
:::

## Where it breaks

First, let's run the same rules on text chosen to be hard. The results are printed as they came out, untouched.

```python
cases = [   # (name, text, values that should be masked)
    ("digits as words", "call zero one zero, one two three four", ["zero one zero, one two three four"]),
    ("dots", "my number is 010.1234.5678", ["010.1234.5678"]),
    ("landline", "the office is 02-123-4567", ["02-123-4567"]),
    ("spelled-out e-mail", "gildong at example dot com", ["gildong at example dot com"]),
    ("nine-digit passport", "passport 123456789", ["123456789"]),
    ("one number, two spellings", "010-1234-5678, 010 1234 5678", ["010-1234-5678", "010 1234 5678"]),
    ("number starting with +", "text +82 10-1234-5678 please", ["+82 10-1234-5678"]),
    ("order code", "order AB1234567, where is it?", []),
    ("tracking number", "tracking 6010123456789", []),
]
hit = wrong = missed = 0
for name, text, want in cases:
    t = {}
    out = mask(text, t)
    got = [value for _, value in t.values()]
    hit += sum(v in want for v in got)
    wrong += sum(v not in want for v in got)
    missed += sum(v not in got for v in want)
    print(f"{name}: {out}")
print(f"masked correctly {hit}, false alarms {wrong}, missed {missed}")
print(f"precision {hit}/{hit + wrong}, recall {hit}/{hit + missed}")

old = re.compile(r"\b[A-Z]{1,2}\d{7,8}\b")      # the passport rule with \b as its edges
particle = "\uc774\uace0"                        # a Korean particle, written glued to the number
print(old.findall("passport M12345678" + particle), old.findall("passport M12345678 " + particle))
print(restore("We'll call {PHONE_1}.", {"{{PHONE_1}}": ("PHONE", "010-1234-5678")}))
```

Output

```text
digits as words: call zero one zero, one two three four
dots: my number is 010.1234.5678
landline: the office is 02-123-4567
spelled-out e-mail: gildong at example dot com
nine-digit passport: passport 123456789
one number, two spellings: {{PHONE_1}}, {{PHONE_2}}
number starting with +: text {{PHONE_INTL_1}} please
order code: order {{PASSPORT_1}}, where is it?
tracking number: tracking {{RRN_1}}
masked correctly 3, false alarms 2, missed 5
precision 3/5, recall 3/8
[] ['M12345678']
We'll call {PHONE_1}.
```

- **A shape written differently is missed.** Digits as words, a number split with dots, a landline and a spelled-out e-mail address all passed straight through. So did a nine-digit passport number. The Presidio documentation describes a US passport number as nine digits, and this rule only knows shapes that start with a letter.
- **A look-alike shape is a false alarm.** An order code was masked as a passport number and a 13-digit tracking number as a resident registration number. After a false alarm the model cannot look up the order.
- **Precision 3/5 and recall 3/8 are not a performance figure.** These nine lines were picked because they are hard. Widen a rule to miss less and it tends to raise more false alarms; narrow it and the opposite tends to happen.
- **One number written two ways gets two placeholders.** The hyphenated number and the spaced one became `{{PHONE_1}}` and `{{PHONE_2}}`. The table compares characters exactly, so values need to be brought to one spelling first.
- **Text glued to a value breaks the word boundary (`\b`).** The Python documentation defines a word boundary as the edge between a word character and a non-word character, and in Unicode text letters of other alphabets are word characters too. Korean attaches particles straight onto a word, so there is no boundary after the last digit. The rules above only check that the neighbours are not Latin letters or digits.
- **If the model rewrites a placeholder, it cannot be restored.** Drop one brace and it stays as it is, like the last line.
- **Masked text can still point to one person.** Hide the name and the number, and "back treatment", the booking date and the branch may still narrow it down to a single person. This is called re-identification.
- **A placeholder can erase meaning the model needed.** Mask an international number whole and the model no longer knows which country it belongs to. Keep the piece the task needs in the tag (for example `{{PHONE_KR_1}}`).
- **The mapping table is the most sensitive thing here.** Every original value is in it. Throw it away when the request ends; if it must be kept, encrypt it and cut down who can read it.
- **If nothing needs restoring, do not make a table.** Logs and indexes almost never need the value back. With no table there is nothing to leak.
- **Logs written before the mask runs.** If code in front logs the request body the moment it arrives, masking later does not help. Masking has to come first.

## What the law says

These are the provisions as read on 2026-12-23 at the Korean national law site (Personal Information Protection Act, Act No. 21445, and its Enforcement Decree, Presidential Decree No. 36804). The English below is my own translation; the Korean text is the authority. This page copies definitions only and does not say which processing is allowed.

| Term | Provision | What the law writes |
|---|---|---|
| Personal information (개인정보) | Act, Article 2, item 1 | Information about a living individual that is (a) information that identifies the individual through a name, resident registration number, image and the like, (b) information that cannot identify a specific individual by itself but can easily be combined with other information to do so, or (c) pseudonymized information |
| Pseudonymization (가명처리) | Act, Article 2, item 1-2 | Processing personal information, by deleting part of it or replacing part or all of it, so that a specific individual cannot be identified without additional information |
| Pseudonymized information (가명정보) | Act, Article 2, item 1 (c) | Pseudonymized information that cannot identify a specific individual without using or combining the additional information needed to restore it to its original state |
| Sensitive information (민감정보) | Act, Article 23 (1) | Information on ideology, belief, joining or leaving a trade union or political party, political opinion, health, sex life and the like, and other personal information prescribed by Presidential Decree that is likely to seriously intrude on privacy |
| Unique identification information (고유식별정보) | Act, Article 24 (1); Decree, Article 19 | Resident registration number, passport number, driver's licence number, alien registration number |
| Information the Act does not apply to | Act, Article 58-2 | Information that can no longer identify an individual even when other information is used, reasonably considering time, cost and technology |

Three things can be read straight from the text.

- **Pseudonymized information is still personal information.** Article 2, item 1 lists it as one branch (c) of personal information. Swapping in placeholders does not take the text outside the law.
- **Health is sensitive information.** The "back treatment" in the example is a kind that Article 23 (1) names. It also happens to be the kind the three detectors find worst.
- **Passport numbers and resident registration numbers are unique identification information.** Article 19 of the Decree names them.

The mapping table in our example plays the same part as the "additional information" in the text. That is my reading. Article 3 (7) says to process data anonymously where that is possible and pseudonymously where anonymity cannot serve the purpose, and Article 28-4 (1) says that when pseudonymized information is processed under the special provisions (Articles 28-2 and 28-3), the additional information must be stored separately.

## Compared with

:::: compare
::: col
**Masking you can undo**

A placeholder plus a mapping table. Whoever holds the table can bring the value back. Use it when the model's reply has to reach the customer intact. The price is that the table must be guarded.
:::
::: col
**One-way masking**

Deleting, covering with stars, or swapping with no table. Nobody can undo it. Use it where the value is never needed again, such as logs and indexes.
:::
::::

| Method | What is left | To undo it you need |
|---|---|---|
| Deleting (redact) | nothing | cannot be undone |
| Covering with a character (mask) | a part, such as `010-****-5678` | cannot be undone |
| Swapping for a placeholder | the type, and the fact "same value" | the mapping table |
| Anonymization | information that points to nobody | cannot be undone |
| Encryption | ciphertext | the key |
| Hashing | a fixed-length digest | cannot be undone |

Swapping for a placeholder is one way to pseudonymize. But the legal definition says "so that a specific individual cannot be identified", so if the text left over still tells you who it is, it has not been pseudonymized. Encryption and hashing are covered on the hash, encryption and encoding page. Presidio's anonymizer has `encrypt` and `hash` too, and its only undo operation (deanonymize) is `decrypt`. Take care with hashing: the eight digits after 010 allow only 100 million (10 to the power 8) numbers, so hashing every one and comparing finds the original.

| | Regex | NER model | LLM |
|---|---|---|---|
| Looks at | the shape of the characters | tokens and nearby context | the meaning of the whole text |
| Finds well | phones, e-mail, numbered IDs | names of people, places, organizations | things hidden in context |
| Same text, same answer | always | usually, for the same model | not necessarily |
| Typical mistake | misses another spelling, false alarm on a look-alike | misses unfamiliar names, wrong label | leaves things out, invents things |
| Where the original goes | inside our code | a small model we run | wherever that LLM runs |

The NER and LLM columns are my own summary, not figures from a document. I did not confirm any accuracy number for any detector, so none is given.

::: fold
**If you know JavaScript**

The same `\b` rule does match in JavaScript. According to the MDN documentation, JavaScript's word characters are only Latin letters, digits and the underscore, so a Korean letter is not a word character and the spot between "8" and that letter is a boundary. This is where a rule written in JavaScript quietly stops matching once it is ported to Python.

```javascript
const rule = /\b[A-Z]{1,2}\d{7,8}\b/g;
console.log("passport M12345678\uc774\uace0".match(rule));
```

Output

```text
[ 'M12345678' ]
```
:::

## Check yourself

::: check
Answer the opening question in your own words. Who finds the phone number, e-mail address and passport number, and who finds the name? Why does the LLM come last?

Phone numbers, e-mail addresses and passport numbers have a fixed shape, so regular expressions find them. A name has no shape, so a named entity recognition model finds it. An LLM is slow, costly and may answer differently each time, and to find the data you would have to send the original text to that model, so it comes last.
:::

::: check
Answer "Is a named entity recognition model an LLM?" Then write the three labels for "Hong / Gildong / .".

Usually not. It is a much smaller, single-purpose model that picks one label from a fixed list for each token instead of writing text. The labels are `B-PERSON`, `I-PERSON`, `O`.
:::

::: check
A message contains both "010-1234-5678" and "010 1234 5678". How many rows will the mapping table have? Guess first, then say what you would change to make it one row.

Two rows (`{{PHONE_1}}`, `{{PHONE_2}}`), because the table compares characters exactly. Strip each found value down to its digits before looking it up in the table and it becomes one row.
:::

::: check
Rebuild it without looking: write, in order, the steps from the example message reaching the model to the reply reaching the customer, and name one thing that was never masked.

(1) The regex rules swap the e-mail address, the phone number and the passport number for placeholders and write them in the mapping table. (2) Named entity recognition finds the name and swaps it the same way. (3) Only the masked text goes to the model. (4) The reply comes back still carrying placeholders. (5) The mapping table swaps them back and the customer sees the result. What stayed to the end was "back treatment".
:::
