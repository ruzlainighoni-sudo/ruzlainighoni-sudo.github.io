#!/usr/bin/env python3
"""Static pre-launch checks for the educational website. No third-party packages."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import subprocess, tempfile, xml.etree.ElementTree as ET, sys

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "ruzlainighoni-sudo.github.io"
errors, warnings, external = [], [], set()
class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.file, self.ids, self.links, self.scripts = file, set(), [], []
        self.script = None
        self.in_title = False
        self.title = ""
        self.viewport = False
        self.images = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids:
                warnings.append(f"{self.file}: duplicate static id {a['id']}")
            self.ids.add(a["id"])
        if tag == "title":
            self.in_title = True
        if tag == "meta" and a.get("name") == "viewport":
            self.viewport = True
        if tag == "img":
            self.images += 1
            if "alt" not in a:
                warnings.append(f"{self.file}: image missing alt")
        if tag in ("a","link","script","img","source","audio","video","iframe","object","embed"):
            for attr in ("href","src","poster","data") if tag == "object" else ("href","src","poster"):
                if a.get(attr):
                    self.links.append(a[attr])
        if tag == "script" and not a.get("src") and a.get("type","").lower() in ("","text/javascript","application/javascript","module"):
            self.script = []
    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.script is not None:
            self.script.append(data)
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.script is not None:
            self.scripts.append("".join(self.script))
            self.script = None

def local_target(url, page):
    if not url or url.startswith("#"):
        return None
    try:
        u = urlsplit(url)
    except ValueError:
        warnings.append(f"{page}: unparseable URL")
        return None
    if u.scheme and u.scheme not in ("http","https"):
        return None
    if u.netloc and u.hostname != DOMAIN:
        external.add(url)
        return None
    if not u.path:
        return None
    p = unquote(u.path)
    target = (ROOT / p.lstrip("/")) if p.startswith("/") else (ROOT / page).parent / p
    if target.is_dir():
        target = target / "index.html"
    return target

def syntax(code, label):
    if not code.strip():
        return
    with tempfile.NamedTemporaryFile(mode="w", suffix=".mjs", encoding="utf-8") as f:
        f.write(code); f.flush()
        proc = subprocess.run(["node", "--check", f.name], capture_output=True, text=True)
        if proc.returncode:
            errors.append(f"{label}: JavaScript syntax error\n{proc.stderr}")

pages = {}
for file in sorted(ROOT.rglob("*.html")):
    rel = file.relative_to(ROOT)
    if any(x.startswith(".") or x == "node_modules" for x in rel.parts):
        continue
    parser = Page(rel)
    parser.feed(file.read_text(encoding="utf-8"))
    pages[rel] = parser
    if not parser.title.strip() or not parser.viewport:
        warnings.append(f"{rel}: missing page title or viewport")
    for link in parser.links:
        target = local_target(link, rel)
        if target is not None and not target.is_file():
            errors.append(f"{rel}: missing local destination {link[:180]}")
    for i, code in enumerate(parser.scripts):
        syntax(code, f"{rel} inline script {i+1}")
for file in sorted(ROOT.rglob("*.js")):
    rel = file.relative_to(ROOT)
    if any(x.startswith(".") or x == "node_modules" for x in rel.parts):
        continue
    syntax(file.read_text(encoding="utf-8"), str(rel))

sitemap = ET.parse(ROOT / "sitemap.xml")
lesson_urls = set()
for loc in sitemap.findall(".//{*}loc"):
    url = (loc.text or "").strip()
    target = local_target(url, Path("index.html"))
    if target is None or not target.is_file():
        errors.append(f"Sitemap: missing destination {url}")
    elif "/lessons/" in url:
        lesson_urls.add(target.resolve())
teaching = pages[Path("teaching.html")]
lesson_links = set()
for url in teaching.links:
    target = local_target(url, Path("teaching.html"))
    if target and "lessons" in target.parts and target.suffix == ".html":
        lesson_links.add(target.resolve())
for target in sorted(lesson_urls - lesson_links):
    errors.append(f"Lesson not discoverable in teaching.html: {target.relative_to(ROOT)}")
for target in sorted(lesson_links - lesson_urls):
    warnings.append(f"Lesson missing from sitemap: {target.relative_to(ROOT)}")
for target in sorted(lesson_urls):
    if "/site-experience.js" not in target.read_text(encoding="utf-8"):
        errors.append(f"Missing shared lesson navigation: {target.relative_to(ROOT)}")
print(f"Checked {len(pages)} HTML files, {len(lesson_links)} linked lessons, {len(external)} unique external URLs (not network-tested).")
for msg in sorted(set(warnings)):
    print("WARNING:", msg)
for msg in sorted(set(errors)):
    print("ERROR:", msg)
sys.exit(bool(errors))
