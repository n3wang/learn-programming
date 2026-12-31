#!/usr/bin/env python3
"""Build card decks from the term tables written in programming lessons.

A table is picked up when the line `{/* term-deck */}` sits above its <PracticeTable>:

    {/* term-deck */}
    <PracticeTable bare>

    | Interface | Role |
    |---|---|
    | `CrudRepository<T, ID>` | Create, read, update and delete |

    </PracticeTable>

The column PracticeTable asks for (`column`, default 1) is the term; the other columns
are its meaning. As in the table, only rows with inline code in that column count.
`{/* term-deck: skip=2 */}` leaves a column out of the meaning (space separated numbers).

Run after editing such a table:   python3 scripts/tables_to_decks.py
Verify the decks are current:     python3 scripts/tables_to_decks.py --check
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DECKS = ROOT / 'src/data/cards/decks'
# deck id -> (title, lesson folder, id prefix, card category of that folder)
AREAS = {
    'springboot': ('Spring Boot', 'java/springboot', 'sb', 'programming/java/springboot'),
    'java': ('Java', 'java', 'java', 'programming/java'),
    'cpp': ('C++', 'cpp', 'cpp', 'programming/cpp'),
    'python': ('Python', 'python', 'py', 'programming/python'),
    'godot': ('Godot', 'godot', 'gd', 'programming/godot'),
    'redhat-tips': ('Red Hat system tips', 'fundamentals/administration/redhat/system-tips', 'rht',
                    'linux-redhat/system-tips'),
}
MARKER = re.compile(r'^\{/\*\s*term-deck\s*(?::(?P<opts>[^*]*))?\*/\}$')
SYMBOLS = {'=': 'eq', '!': 'not', '<': 'lt', '>': 'gt', '+': 'plus', '-': 'minus', '*': 'star',
           '/': 'slash', '%': 'mod', '&': 'amp', '|': 'pipe', '[': 'sq', ']': '', '.': '-',
           '^': 'caret', '~': 'tilde', '@': '', '_': '-', ':': '-', '?': 'q'}


def cells(row):
    return [c.strip().replace('\\|', '|') for c in re.split(r'(?<!\\)\|', row.strip())[1:-1]]


def attrs(tag):
    column = re.search(r'column=\{(\d+)\}', tag)
    optional = re.search(r'optional=["\']([^"\']*)["\']', tag)
    bare_words = re.sub(r'\w+=(\{[^}]*\}|"[^"]*"|\'[^\']*\')', '', tag)
    return {
        'column': int(column.group(1)) if column else 1,
        'optional': optional.group(1).split() if optional else [],
        'bare': bool(re.search(r'\bbare\b', bare_words)),
        'words': bool(re.search(r'\bwords\b', bare_words)),
        'anyCase': bool(re.search(r'\banyCase\b', bare_words)),
    }


def marked_tables(path):
    lines = path.read_text(encoding='utf-8').split('\n')
    fence = False
    for i, line in enumerate(lines):
        if line.lstrip().startswith(('```', '~~~')):
            fence = not fence
        found = None if fence else MARKER.match(line.strip())
        if not found:
            continue
        j = i + 1
        while j < len(lines) and not lines[j].startswith('<PracticeTable'):
            j += 1
        tag = lines[j] if j < len(lines) else ''
        k = j + 1
        while k < len(lines) and not lines[k].startswith('|'):
            k += 1
        rows = []
        head = cells(lines[k]) if k < len(lines) else []
        k += 2
        while k < len(lines) and lines[k].startswith('|'):
            rows.append(cells(lines[k]))
            k += 1
        if not rows:
            sys.exit(f'{path}:{i + 1}: no <PracticeTable> table after the term-deck marker')
        skip = re.search(r'skip=([\d ]+)', found.group('opts') or '')
        yield attrs(tag), head, rows, {int(n) for n in skip.group(1).split()} if skip else set()


def plain(text):
    """Cell markdown -> card text. Inline code keeps its backticks."""
    text = re.sub(r'</?Hl[^>]*>', '', text)
    parts = text.split('`')
    for i in range(0, len(parts), 2):  # outside code only
        part = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', parts[i])
        part = re.sub(r'\*\*([^*]+)\*\*', r'\1', part).replace('**', '')
        part = re.sub(r'(?<![\w*])\*([^*\s][^*]*)\*(?![\w*])', r'\1', part)
        parts[i] = part.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
    return '`'.join(parts).strip()


def term_of(cell, opts):
    codes = re.findall(r'`([^`]+)`', cell)
    if not codes:
        return ''
    out = []
    for code in codes:
        if opts['bare']:
            before = None
            while before != code:
                before = code
                code = re.sub(r'\([^()]*\)|<[^<>]*>', '', code)
        for word in opts['optional']:
            if word.endswith('.') and code.startswith(word):
                code = code[len(word):]
        out.append(code.strip() or codes[len(out)])
    return ' / '.join(out)


def slug(text):
    out = ''.join(c if c.isalnum() else f'-{SYMBOLS.get(c, "")}-' for c in text.lower())
    return re.sub(r'-+', '-', out).strip('-') or 'x' + text.encode().hex()


def hide(term, text, any_case):
    """The meaning must not give the term away. Symbols and very short names stay."""
    if len(term) < 3 or not any(c.isalpha() for c in term):
        return text
    return re.sub(rf'(?<!\w){re.escape(term)}(?!\w)', '…', text, flags=re.I if any_case else 0)


def meaning(term, head, row, opts, skip):
    term_col = opts['column'] - 1
    keep = [i for i in range(len(row)) if i != term_col and i + 1 not in skip
            and plain(row[i]) not in ('', '—', '-')]
    any_case = opts['words'] or opts['anyCase']
    if len(head) == 2 and keep:
        return hide(term, plain(row[keep[0]]), any_case)
    parts = []
    for i in keep:
        label = plain(head[i])
        value = hide(term, plain(row[i]), any_case)
        parts.append(f'{label.rstrip("?")}: {value}' if label else value)
    return ' · '.join(parts)


def title_of(path):
    text = path.read_text(encoding='utf-8')
    found = re.search(r'^title:\s*["\']?(.*?)["\']?\s*$', text.split('\n---', 1)[0], re.M) if text.startswith('---') else None
    found = found or re.search(r'^#\s+(.*?)\s*$', text, re.M)
    return found.group(1) if found else path.stem


def area_of(rel):
    """The area with the deepest lesson folder that holds this page."""
    inside = [area for area, spec in AREAS.items() if rel.startswith(spec[1] + '/')]
    return max(inside, key=lambda area: len(AREAS[area][1]))


def build():
    decks = {}
    warnings = []
    folders = [spec[1] for spec in AREAS.values()]
    files = sorted({p for folder in folders for p in (ROOT / folder).rglob('*.md*')})
    for path in files:
        rel = path.relative_to(ROOT).with_suffix('').as_posix()
        tables = list(marked_tables(path))
        if not tables:
            continue
        area = area_of(rel)
        title, folder, prefix, root = AREAS[area]
        deck = decks.setdefault(area, {
            'schema': 'l0l-cards/1',
            'deck': {
                'id': area, 'title': title, 'category': root, 'version': 1,
                'matchHint': 'Pick a term on the left, then what it means on the right.',
                'categories': {} if root.startswith('programming/') else {root: {'label': 'System tips'}},
            },
            'cards': [],
        })
        category = f'{root}/{rel[len(folder) + 1:]}'
        deck['deck']['categories'][category] = {'label': title_of(path)}
        key = slug(rel[len(folder) + 1:])
        terms, meanings = set(), {}
        for opts, head, rows, skip in tables:
            if not any(term_of(row[opts['column'] - 1], opts) for row in rows):
                sys.exit(f'{rel}: table "{" | ".join(head)}" has no inline code in column {opts["column"]}, so nothing is asked')
            for row in rows:
                term = term_of(row[opts['column'] - 1], opts)
                if not term:
                    continue
                definition = meaning(term, head, row, opts, skip)
                if term.lower() in terms and (opts['words'] or opts['anyCase'] or term in {c['term'] for c in deck['cards'] if c['category'] == category}):
                    warnings.append(f'{rel}: duplicate term "{term}" left out')
                    continue
                if definition in meanings:
                    warnings.append(f'{rel}: "{term}" and "{meanings[definition]}" have the same meaning')
                terms.add(term.lower())
                meanings[definition] = term
                card_id = f'{prefix}-{key}-{slug(term)}'
                taken = {c['id'] for c in deck['cards']}
                n = 2
                while card_id in taken:
                    card_id = f'{prefix}-{key}-{slug(term)}-{n}'
                    n += 1
                card = {'id': card_id, 'term': term, 'definition': definition,
                        'category': category, 'link': f'/{rel}'}
                card['anyCase' if opts['words'] or opts['anyCase'] else 'code'] = True
                deck['cards'].append(card)
    return decks, warnings


def main():
    decks, warnings = build()
    stale = []
    for area, data in decks.items():
        out = DECKS / f'{area}-lessons.json'
        text = json.dumps(data, ensure_ascii=False, indent=1) + '\n'
        if not out.exists() or out.read_text(encoding='utf-8') != text:
            stale.append(out.name)
            if '--check' not in sys.argv:
                out.write_text(text, encoding='utf-8')
    for warning in warnings:
        print('warning:', warning)
    for area, data in decks.items():
        lessons = {card['category'] for card in data['cards']}
        print(f'{area:12} {len(data["cards"]):4} cards from {len(lessons)} lessons')
    if '--check' in sys.argv and stale:
        sys.exit('out of date: ' + ', '.join(stale))


if __name__ == '__main__':
    main()
