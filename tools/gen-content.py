#!/usr/bin/env python3
"""Собирает content/manifest.json: список страниц (content/**/*.md) и описаний версий (notes/<плагин>/<версия>.md).
Запуск из корня репозитория:  python tools/gen-content.py
Проверяет шапки страниц: нужен title, id не должен повторяться. Порядок страниц: поле order в шапке, затем имя файла."""
import json, re, sys
from pathlib import Path

base = Path(__file__).resolve().parent.parent
root, notes = base / 'content', base / 'notes'

def head(path):
    m = re.match(r'^---\r?\n(.*?)\r?\n---', path.read_text(encoding='utf-8'), re.S)
    return dict(re.findall(r'^([\w-]+):[ \t]*(.*?)\r?$', m.group(1), re.M)) if m else {}

files = sorted(p.relative_to(root).as_posix() for p in root.rglob('*.md'))
def order_of(f):
    m = re.match(r'\d+', head(root / f).get('order', ''))
    return int(m.group()) if m else 10_000
files.sort(key=lambda f: ('/' in f, order_of(f), f))

seen, problems = {}, []
for f in files:
    meta = head(root / f)
    if not meta.get('title'): problems.append(f'{f}: нет title в шапке')
    ident = meta.get('id') or Path(f).stem
    if ident in seen: problems.append(f'{f}: id «{ident}» уже занят файлом {seen[ident]}')
    seen[ident] = f

versions = sorted((p.relative_to(notes).as_posix() for p in notes.rglob('*.md')), key=lambda f: (f.split('/')[0], f)) if notes.exists() else []
(root / 'manifest.json').write_text(json.dumps({'pages': files, 'notes': versions}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'страниц: {len(files)}, описаний версий: {len(versions)}')
for x in problems: print('ОШИБКА', x)
sys.exit(1 if problems else 0)
