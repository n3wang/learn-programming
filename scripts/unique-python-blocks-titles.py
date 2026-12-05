"""Give each bare 'Try it' PythonBlocksEditor a unique numbered title."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "python" / "lesson-notes"
FILES = [
    "lesson-1a.mdx",
    "lesson-2a.mdx",
    "lesson-2b.mdx",
    "lesson-3a.mdx",
    "lesson-4a.mdx",
    "lesson-4b.mdx",
    "lesson-5a.mdx",
    "lesson-6a.mdx",
    "lesson-6b.mdx",
]


def main() -> None:
    for name in FILES:
        path = ROOT / name
        text = path.read_text(encoding="utf-8")
        counter = 0

        def repl(m: re.Match[str]) -> str:
            nonlocal counter
            body = m.group(1)
            tm = re.search(r'title="([^"]*)"', body)
            title = tm.group(1) if tm else "Try it"
            if title == "Try it" or title.startswith("Try it ("):
                counter += 1
                body = re.sub(
                    r'title="[^"]*"',
                    f'title="Try it {counter}"',
                    body,
                    count=1,
                )
            return f"<PythonBlocksEditor{body}/>"

        new_text = re.sub(r"<PythonBlocksEditor([\s\S]*?)/>", repl, text)
        path.write_text(new_text, encoding="utf-8")
        print(name, "try-it count", counter)


if __name__ == "__main__":
    main()
