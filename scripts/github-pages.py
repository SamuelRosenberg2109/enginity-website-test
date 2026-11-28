"""Prepare dist/ for a GitHub Pages test site.

GitHub Pages serves a project site under /<repo>/, so root-absolute links
(/logos/..., /#about) would break. This rewrites them to relative links and
swaps the Netlify forms (which need Netlify) for a short notice.
Usage: python3 scripts/github-pages.py dist
"""
import os, re, sys, posixpath

root = sys.argv[1] if len(sys.argv) > 1 else 'dist'
pages = [os.path.relpath(os.path.join(d, f), root) for d, _, fs in os.walk(root) for f in fs if f.endswith('.html')]

def rel(target, page):
    path, _, frag = target.partition('#')
    frag = '#' + frag if frag else ''
    if path.endswith('/'):
        path += 'index.html'
    path = path.lstrip('/')
    if path == page and frag:
        return frag
    return posixpath.relpath(path, posixpath.dirname(page) or '.') + frag

for page in pages:
    p = os.path.join(root, page)
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'(href|src|action|srcset)="(/(?!/)[^"]*)"', lambda m: f'{m.group(1)}="{rel(m.group(2), page)}"', s)
    note = 'Test version — the form is not sent.' if page.startswith('en/') else 'גרסת בדיקה — הטופס לא נשלח.'
    s = s.replace('<form class="form"', '<form class="form" onsubmit="event.preventDefault();this.innerHTML=\'<p style=&quot;font-size:20px;font-weight:600&quot;>' + note + '</p>\'"')
    s = s.replace('<head>', '<head><meta name="robots" content="noindex">', 1)
    open(p, 'w', encoding='utf-8').write(s)

# stylesheets live in /_astro/, so root-absolute url(/...) becomes ../
for d, _, fs in os.walk(root):
    for f in fs:
        if f.endswith('.css'):
            p = os.path.join(d, f)
            css = open(p, encoding='utf-8').read()
            open(p, 'w', encoding='utf-8').write(re.sub(r'url\((["\']?)/(?!/)', r'url(\1../', css))

open(os.path.join(root, '.nojekyll'), 'w').close()
print(f'prepared {len(pages)} pages for GitHub Pages')
