"""Check generated book pages and internal links without third-party packages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.links = []
        self.headings = 0
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        if tag == 'h1':
            self.headings += 1
        for key in ['href', 'src']:
            if attrs.get(key):
                self.links.append((tag, attrs[key]))

def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else '_book').resolve()
    paths = sorted(root.glob('*.html'))
    source_root = Path(__file__).resolve().parent.parent
    expected = {p.stem for p in source_root.glob('*.qmd')}
    actual = {p.stem for p in paths}
    assert actual == expected, f'Book pages differ: missing={expected - actual}, extra={actual - expected}'
    pages = {p.resolve(): Page(p) for p in paths}
    failures = []
    checked = 0
    for path, page in pages.items():
        if not page.headings:
            failures.append(f'{path.name}: missing page heading')
        for tag, link in page.links:
            url = urlsplit(link)
            if tag == 'script' and (url.scheme or url.netloc):
                failures.append(f'{path.name}: external runtime script {link}')
            if url.scheme or url.netloc or link.startswith('data:'):
                continue
            route = unquote(url.path)
            if route.startswith('/RSI-Agents/'):
                target = root / route[len('/RSI-Agents/'):]
            elif route.startswith('/'):
                target = root / route.lstrip('/')
            else:
                target = path.parent / route if route else path
            target = target.resolve()
            if target.is_dir():
                target = target / 'index.html'
            if not target.is_file():
                failures.append(f'{path.name}: missing {link}')
            elif url.fragment and target.suffix == '.html' and target in pages:
                fragment = unquote(url.fragment)
                if fragment not in pages[target].ids and not fragment.startswith(':~:'):
                    failures.append(f'{path.name}: missing anchor {link}')
            checked += 1
    assert (root / 'papers/rsi-agents-survey.pdf').stat().st_size > 1_000_000
    assert (root / 'assets/vendor/mathjax/tex-chtml-full.js').is_file()
    assert (root / 'search.json').is_file()
    if failures:
        raise SystemExit('\n'.join(failures))
    print(f'PASS: {len(pages)} HTML pages, {checked} local references, PDF, search index and local MathJax.')

if __name__ == '__main__':
    main()
