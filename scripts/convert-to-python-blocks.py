"""One-shot: replace PistonRunner / CodeExercise with PythonBlocksEditor in intro lessons."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "python" / "lesson-notes"
FILES = [
    "lesson-2a.mdx",
    "lesson-2b.mdx",
    "lesson-3a.mdx",
    "lesson-4a.mdx",
    "lesson-4b.mdx",
    "lesson-5a.mdx",
    "lesson-6a.mdx",
    "lesson-6b.mdx",
]


def convert_piston(block: str) -> str:
    cm = re.search(r"code=\{`(.*?)`\}", block, re.S)
    if not cm:
        return block
    code = cm.group(1)
    hm = re.search(r'height="([^"]+)"', block)
    height = hm.group(1) if hm else "360px"
    try:
        n = int(height.replace("px", ""))
        if n < 360:
            height = "360px"
    except ValueError:
        height = "380px"
    return (
        "<PythonBlocksEditor\n"
        '  title="Try it"\n'
        f'  height="{height}"\n'
        f"  starter={{`{code}`}}\n"
        "/>"
    )


def convert_code_ex(block: str) -> str:
    def prop(name: str) -> str | None:
        mm = re.search(rf'{name}="([^"]*)"', block)
        return mm.group(1) if mm else None

    def prop_tick(name: str) -> str | None:
        mm = re.search(rf"{name}=\{{`(.*?)`\}}", block, re.S)
        return mm.group(1) if mm else None

    def prop_brace(name: str) -> str | None:
        mm = re.search(rf"{name}=\{{(\[.*?\])\}}", block, re.S)
        return mm.group(1) if mm else None

    title = prop("title") or "Practice"
    prompt = prop("prompt") or ""
    starter = prop_tick("starter") or "pass\n"
    wrap_suf = prop_tick("wrapSuffix") or ""
    wrap_pre = prop_tick("wrapPrefix") or ""
    tests = prop_brace("tests") or "[]"

    parts = [
        "<PythonBlocksEditor",
        f'  title="{title}"',
        '  height="420px"',
    ]
    if prompt:
        parts.append(f'  prompt="{prompt}"')
    parts.append(f"  starter={{`{starter}`}}")
    if wrap_pre.strip():
        parts.append(f"  wrapPrefix={{`{wrap_pre}`}}")
    if wrap_suf.strip():
        parts.append(f"  wrapSuffix={{`{wrap_suf}`}}")
    if "input()" in wrap_suf or "stdin" in tests:
        parts.append("  showStdin={true}")
    parts.append(f"  tests={{{tests}}}")
    parts.append("/>")
    return "\n".join(parts)


def main() -> None:
    for name in FILES:
        path = ROOT / name
        if not path.exists():
            print("missing", name)
            continue
        text = path.read_text(encoding="utf-8")
        orig = text
        text = re.sub(r"<PistonRunner[\s\S]*?/>", lambda m: convert_piston(m.group(0)), text)
        text = re.sub(r"<CodeExercise[\s\S]*?/>", lambda m: convert_code_ex(m.group(0)), text)
        text = re.sub(
            r"Prefer blocks\? Try the same ideas in \[Chapter Blocks[^\]]+\]\([^)]+\) "
            r"\(Blockly ↔ Python, still runs on Piston\)\.\n\n",
            "",
            text,
        )
        if text != orig:
            path.write_text(text, encoding="utf-8")
            print(
                "updated",
                name,
                "editors",
                text.count("<PythonBlocksEditor"),
                "left Piston",
                text.count("<PistonRunner"),
                "left CodeEx",
                text.count("<CodeExercise"),
            )
        else:
            print("unchanged", name)


if __name__ == "__main__":
    main()
