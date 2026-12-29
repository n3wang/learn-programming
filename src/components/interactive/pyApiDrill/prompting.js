/** Check 3 — Prompt Engineering + Advanced Text Generation. */
import {card, uses} from './cardHelpers';

const py = String.raw;

export const CHALLENGES = [
  card({
    id: 'aie3-chat-template', lesson: 'aie-6', api: 'hf-chat', title: 'Apply a chat template', defines: 'apply_template',
    prompt: 'Write `apply_template(messages)` in Phi-3 style: each message becomes `<|role|>`, a newline, the content, `<|end|>` and a newline. Finish with `<|assistant|>` so the model knows it is **its turn**.',
    given: py`
messages = [
    {"role": "user", "content": "Hi"},
    {"role": "assistant", "content": "Hello!"},
    {"role": "user", "content": "Tell me a joke."},
]`,
    todo: 'apply_template(messages) -> prompt string',
    solution: py`
def apply_template(messages):
    prompt = ""
    for m in messages:
        prompt += f"<|{m['role']}|>\n{m['content']}<|end|>\n"
    return prompt + "<|assistant|>"`,
    main: py`
print(apply_template(messages))`,
    out: '<|user|>\nHi<|end|>\n<|assistant|>\nHello!<|end|>\n<|user|>\nTell me a joke.<|end|>\n<|assistant|>',
  }),
  card({
    id: 'aie3-components', lesson: 'aie-6', api: 'str-join', title: 'Modular prompt', defines: 'build_prompt',
    prompt: 'Write `build_prompt(**parts)`: join the parts with a newline in the order given, and **skip** any part that is empty or `None`. This makes it easy to [[orange:remove one component]] and compare results.',
    todo: 'build_prompt(**parts) -> string',
    solution: py`
def build_prompt(**parts):
    return "\n".join(part for part in parts.values() if part)`,
    main: py`
print(build_prompt(
    persona="You are an expert editor.",
    instruction="Summarize the text.",
    audience=None,
    data="Text: LLMs predict tokens.",
))`,
    out: 'You are an expert editor.\nSummarize the text.\nText: LLMs predict tokens.',
    checks: [uses('\\*\\*\\w+', '**parts')],
  }),
  card({
    id: 'aie3-fewshot', lesson: 'aie-6', api: 'few-shot', title: 'Few-shot messages', defines: 'few_shot',
    prompt: 'Write `few_shot(examples, question)`: turn each `(input, output)` example into a [[blue:user]] message and an [[green:assistant]] message, then add the real question as the **last user** message.',
    given: 'examples = [("I loved it", "positive"), ("Boring", "negative")]',
    todo: 'few_shot(examples, question) -> list of {"role", "content"} dicts',
    solution: py`
def few_shot(examples, question):
    messages = []
    for text, label in examples:
        messages.append({"role": "user", "content": text})
        messages.append({"role": "assistant", "content": label})
    messages.append({"role": "user", "content": question})
    return messages`,
    main: py`
for m in few_shot(examples, "What a film!"):
    print(m["role"], "|", m["content"])`,
    out: 'user | I loved it\nassistant | positive\nuser | Boring\nassistant | negative\nuser | What a film!',
  }),
  card({
    id: 'aie3-extract', lesson: 'aie-6', api: 're', title: 'Final answer from a chain of thought', defines: 'final_answer',
    prompt: 'Reasoning comes first, the answer last. Write `final_answer(text)`: use a regex to return the integer after `Answer:`, or `None` if there is none. If it appears more than once, use the **last** one.',
    given: 'import re',
    todo: 'final_answer(text) -> int or None',
    solution: py`
def final_answer(text):
    found = re.findall(r"Answer:\s*(-?\d+)", text)
    return int(found[-1]) if found else None`,
    main: py`
print(final_answer("23 - 20 = 3, then 3 + 6 = 9. Answer: 9"))
print(final_answer("Answer: 8. Wait, check again. Answer: 9"))
print(final_answer("I do not know."))`,
    out: '9\n9\nNone',
    checks: [uses('re\\.\\w+\\(', 're.findall(…)')],
  }),
  card({
    id: 'aie3-consistency', lesson: 'aie-6', api: 'counter', title: 'Self-consistency vote', defines: 'majority',
    prompt: 'Sample several answers and keep the most common one. Write `majority(answers)`: return `(answer, share)`, where `share` is the **fraction** of votes it won. Ignore `None` answers completely.',
    given: 'from collections import Counter',
    todo: 'majority(answers) -> (answer, share)',
    solution: py`
def majority(answers):
    votes = [a for a in answers if a is not None]
    answer, count = Counter(votes).most_common(1)[0]
    return answer, count / len(votes)`,
    main: py`
print(majority([9, 8, 9, None, 9]))`,
    out: '(9, 0.75)',
    checks: [uses('Counter\\(', 'Counter(…)')],
  }),
  card({
    id: 'aie3-json', lesson: 'aie-6', api: 'json', title: 'Verify JSON output', defines: 'parse_character',
    prompt: 'Never trust model output blindly. Write `parse_character(text)`: return the dict if the text is **valid JSON**, is an object, and has both keys `name` and `armor`. Otherwise return `None`, so the caller can [[orange:retry]].',
    given: 'import json',
    todo: 'parse_character(text) -> dict or None',
    solution: py`
def parse_character(text):
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        return None
    if isinstance(data, dict) and {"name", "armor"} <= data.keys():
        return data
    return None`,
    main: py`
print(parse_character('{"name": "Aria", "armor": "leather"}'))
print(parse_character('{"name": "Aria", "armor": '))
print(parse_character('{"name": "Aria"}'))
print(parse_character('[1, 2]'))`,
    out: "{'name': 'Aria', 'armor': 'leather'}\nNone\nNone\nNone",
    checks: [uses('json\\.loads\\(', 'json.loads(…)')],
  }),
  card({
    id: 'aie3-quantize', lesson: 'aie-7', api: 'np-round', title: 'Quantize weights to int8', defines: 'quantize',
    prompt: 'Write `quantize(w)`: `scale` is the largest absolute weight divided by `127`. Return `(q, scale)`, where `q` is `w / scale` rounded and stored as **int8**. `q * scale` gives back [[orange:nearly]] the same weights in a quarter of the float32 memory.',
    given: 'import numpy as np',
    todo: 'quantize(w) -> (int8 array, scale)',
    solution: py`
def quantize(w):
    scale = np.abs(w).max() / 127
    return np.round(w / scale).astype(np.int8), scale`,
    main: py`
w = np.array([0.5, -1.27, 0.123], dtype=np.float32)
q, scale = quantize(w)
print(q.tolist(), q.dtype)
print([f"{x:.2f}" for x in q * scale])
print(w.nbytes, "->", q.nbytes, "bytes")`,
    out: "[50, -127, 12] int8\n['0.50', '-1.27', '0.12']\n12 -> 3 bytes",
    checks: [uses('int8', 'astype(np.int8)')],
  }),
  card({
    id: 'aie3-chain', lesson: 'aie-7', api: 'lc-chains', title: 'Sequential chain', defines: 'run_chain',
    prompt: 'Write `run_chain(steps, inputs)`: `steps` is a list of `(output_key, function)`. Each function gets **everything produced so far** as a dict, and its result is stored under `output_key`. Return the final dict without changing `inputs`.',
    given: py`
steps = [  # each lambda stands in for prompt | llm
    ("title", lambda d: f"The {d['summary'].title()}"),
    ("character", lambda d: f"Hero of '{d['title']}'"),
    ("story", lambda d: f"{d['character']} faces the {d['summary']}"),
]`,
    todo: 'run_chain(steps, inputs) -> dict with every output',
    solution: py`
def run_chain(steps, inputs):
    state = dict(inputs)
    for key, step in steps:
        state[key] = step(state)
    return state`,
    main: py`
inputs = {"summary": "lost storm"}
for key, value in run_chain(steps, inputs).items():
    print(key, "=", value)
print(inputs)`,
    out: "summary = lost storm\ntitle = The Lost Storm\ncharacter = Hero of 'The Lost Storm'\nstory = Hero of 'The Lost Storm' faces the lost storm\n{'summary': 'lost storm'}",
  }),
  card({
    id: 'aie3-window', lesson: 'aie-7', api: 'deque', title: 'Windowed memory', defines: 'WindowMemory',
    prompt: 'Write a class `WindowMemory(k)` that keeps only the last `k` exchanges. `save(user, ai)` stores one exchange; `load()` returns the history as text, one line per message. A `deque` with **maxlen** [[red:drops the oldest]] for you.',
    given: 'from collections import deque',
    todo: 'WindowMemory(k) with save(user, ai) and load()',
    solution: py`
class WindowMemory:
    def __init__(self, k):
        self.turns = deque(maxlen=k)

    def save(self, user, ai):
        self.turns.append((user, ai))

    def load(self):
        return "\n".join(f"Human: {u}\nAI: {a}" for u, a in self.turns)`,
    main: py`
memory = WindowMemory(k=2)
memory.save("I am Ana", "Hi Ana")
memory.save("1 + 1?", "2")
memory.save("What is my name?", "I do not know")
print(memory.load())`,
    out: 'Human: 1 + 1?\nAI: 2\nHuman: What is my name?\nAI: I do not know',
    checks: [uses('deque\\(', 'deque(maxlen=k)')],
  }),
  card({
    id: 'aie3-react-parse', lesson: 'aie-7', api: 're', title: 'Parse a ReAct step', defines: 'parse_step',
    prompt: 'Write `parse_step(text)`: if the text has `Final Answer: …`, return `("finish", answer)`. Otherwise return `(tool, tool_input)` from the `Action:` and `Action Input:` lines. **Strip** extra spaces.',
    given: py`
import re

step = """Thought: I need to multiply.
Action: calculator
Action Input: 3 * 7"""`,
    todo: 'parse_step(text) -> (tool, input) or ("finish", answer)',
    solution: py`
def parse_step(text):
    done = re.search(r"Final Answer:\s*(.+)", text)
    if done:
        return "finish", done.group(1).strip()
    tool = re.search(r"Action:\s*(.+)", text).group(1).strip()
    tool_input = re.search(r"Action Input:\s*(.+)", text).group(1).strip()
    return tool, tool_input`,
    main: py`
print(parse_step(step))
print(parse_step("Thought: I know it.\nFinal Answer: 21 "))`,
    out: "('calculator', '3 * 7')\n('finish', '21')",
  }),
  card({
    id: 'aie3-agent', lesson: 'aie-7', api: 'lc-agents', title: 'The agent loop', defines: 'run_agent',
    prompt: 'Write `run_agent(question, max_steps)`: each step call `llm(log)`, which returns `(action, value)`. On `"finish"` return `value`. Otherwise run `tools[action](value)` and append `Observation: …` to `log`. Return `"gave up"` after `max_steps`, so a confused agent [[red:cannot loop forever]].',
    given: py`
tools = {"price": lambda item: {"laptop": 1000}[item], "to_eur": lambda usd: usd * 0.9}

def llm(log):  # scripted stand-in for the model; it reads the observations
    if len(log) == 1:
        return "price", "laptop"
    if len(log) == 2:
        return "to_eur", int(log[-1].split()[-1])
    return "finish", log[-1].split()[-1] + " EUR"`,
    todo: 'run_agent(question, max_steps) -> final answer',
    solution: py`
def run_agent(question, max_steps):
    log = [question]
    for _ in range(max_steps):
        action, value = llm(log)
        if action == "finish":
            return value
        log.append(f"Observation: {tools[action](value)}")
    return "gave up"`,
    main: py`
print(run_agent("Laptop price in EUR?", 5))
print(run_agent("Laptop price in EUR?", 2))`,
    out: '900.0 EUR\ngave up',
  }),
];
