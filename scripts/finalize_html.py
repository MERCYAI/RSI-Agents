"""Remove Pandoc's legacy ES6 CDN shim; supported browsers implement ES6.

MathJax and all book functionality remain local. Do not remove any other script.
"""
from pathlib import Path
import re

pattern = re.compile(r'\s*<script src="https://cdnjs\.cloudflare\.com/polyfill/v3/polyfill\.min\.js\?features=es6"></script>')
changed = 0
for page in Path('_book').glob('*.html'):
    source = page.read_text(encoding='utf-8')
    result, count = pattern.subn('', source)
    if count:
        page.write_text(result, encoding='utf-8')
        changed += 1
print(f'Local runtime assets: removed legacy external ES6 shim from {changed} pages.')
