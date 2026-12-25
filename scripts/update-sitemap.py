#!/usr/bin/env python3
"""Regenerate the sitemap from canonical public HTML pages and lecture links.
Run from the repository root: python3 scripts/update-sitemap.py
Use --check in CI to detect drift without changing files.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
import argparse

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://ruzlainighoni-sudo.github.io/"
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.canonical = None
        self.noindex = False
        self.links = []
        self.feed(file.read_text(encoding="utf-8"))
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if tag == "meta" and a.get("name", "").lower() in ("robots", "googlebot"):
            self.noindex |= "noindex" in a.get("content", "").lower()
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

def public_url(file):
    p = Page(file)
    url = p.canonical
    if p.noindex or not url or not url.startswith(BASE):
        return None
    path = unquote(urlsplit(url).path).lstrip("/")
    target = ROOT / path
    if not path or url.endswith("/"):
        target = target / "index.html"
    return url if target.resolve() == file.resolve() else None

def discover():
    result = set()
    for file in ROOT.glob("*.html"):
        url = public_url(file)
        if url:
            result.add(url)
    for link in Page(ROOT / "teaching.html").links:
        u = urlsplit(link)
        if u.netloc and u.netloc != urlsplit(BASE).netloc:
            continue
        path = unquote(u.path).lstrip("/")
        if not path.startswith("lessons/"):
            continue
        file = ROOT / path
        if path.endswith("/"):
            file = file / "index.html"
        if not file.is_file():
            raise SystemExit(f"Missing lecture target: {link}")
        url = public_url(file)
        if not url:
            raise SystemExit(f"Lecture missing a self-canonical indexable URL: {link}")
        result.add(url)
    return sorted(result)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    urls = discover()
    file = ROOT / "sitemap.xml"
    if args.check:
        existing = [e.text for e in ET.parse(file).getroot().findall(f"{{{NS}}}url/{{{NS}}}loc")]
        if sorted(existing) != urls:
            raise SystemExit("Sitemap drift; run python3 scripts/update-sitemap.py. Missing: "
                             + str(sorted(set(urls)-set(existing))) + "; extra: "
                             + str(sorted(set(existing)-set(urls))))
        print(f"Sitemap verified: {len(urls)} URLs")
    else:
        ET.register_namespace("", NS)
        tree = ET.Element(f"{{{NS}}}urlset")
        for url in urls:
            ET.SubElement(ET.SubElement(tree, f"{{{NS}}}url"), f"{{{NS}}}loc").text = url
        ET.indent(tree, space="  ")
        ET.ElementTree(tree).write(file, encoding="utf-8", xml_declaration=True)
        print(f"Sitemap updated: {len(urls)} URLs")

if __name__ == "__main__":
    main()
