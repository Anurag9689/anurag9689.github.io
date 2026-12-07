#!/usr/bin/env python3
"""
Zero-dependency blog manifest & data builder for anurag9689.github.io.

Usage:
  Drop any new blog folder under blog/posts/<bundle>/ containing one or more
  .md files (with YAML frontmatter) and a relative images/ folder, then run:
      python3 blog/build_blog.py

Generates:
  - blog/posts.json      (clean metadata manifest)
  - blog/posts-data.js   (browser-ready bundle working on both GitHub Pages & file://)
"""

import json
import os
import re
import sys
from pathlib import Path

BLOG_DIR = Path(__file__).resolve().parent
POSTS_ROOT = BLOG_DIR / "posts"


def parse_frontmatter(raw_text: str):
    """Parse simple YAML frontmatter (scalars + dash lists) without external deps."""
    match = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", raw_text, re.DOTALL)
    if not match:
        return {}, raw_text

    fm_block = match.group(1)
    body = raw_text[match.end():]
    meta = {}
    current_list_key = None

    for line in fm_block.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        list_match = re.match(r"^\s*-\s+(.*)$", line)
        if list_match and current_list_key:
            val = list_match.group(1).strip().strip('"').strip("'")
            meta[current_list_key].append(val)
            continue

        kv_match = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if kv_match:
            key = kv_match.group(1).strip()
            val = kv_match.group(2).strip()
            if val == "":
                meta[key] = []
                current_list_key = key
            else:
                current_list_key = None
                if (val.startswith('"') and val.endswith('"')) or (
                    val.startswith("'") and val.endswith("'")
                ):
                    val = val[1:-1]
                elif val.lower() in ("true", "false"):
                    val = val.lower() == "true"
                meta[key] = val

    return meta, body


def resolve_rel_path(md_path: Path, rel_ref: str) -> str:
    """Resolve a relative reference from md_path to a path relative to blog/."""
    if not rel_ref or rel_ref.startswith(("http://", "https://", "/")):
        return rel_ref
    resolved = (md_path.parent / rel_ref).resolve()
    return resolved.relative_to(BLOG_DIR).as_posix()


def extract_slug_from_md_ref(rel_ref: str) -> str:
    if not rel_ref:
        return ""
    return Path(rel_ref).stem


def build():
    if not POSTS_ROOT.exists():
        print(f"Error: {POSTS_ROOT} does not exist.", file=sys.stderr)
        sys.exit(1)

    posts = []
    broken_images = []

    for md_path in sorted(POSTS_ROOT.rglob("*.md")):
        if md_path.name.lower() == "readme.md":
            continue

        raw = md_path.read_text(encoding="utf-8")
        meta, body = parse_frontmatter(raw)

        slug = meta.get("slug") or md_path.stem
        base_dir_rel = md_path.parent.relative_to(BLOG_DIR).as_posix()
        md_rel = md_path.relative_to(BLOG_DIR).as_posix()

        # Verify all relative image references inside Markdown body
        for img_match in re.finditer(r"!\[[^\]]*\]\(([^)]+)\)", body):
            img_ref = img_match.group(1).strip().split()[0]
            if not img_ref.startswith(("http://", "https://", "/")):
                target = (md_path.parent / img_ref).resolve()
                if not target.exists():
                    broken_images.append((md_rel, img_ref))

        cover_rel = ""
        if meta.get("coverImage"):
            cover_target = (md_path.parent / meta["coverImage"]).resolve()
            if not cover_target.exists():
                broken_images.append((md_rel, meta["coverImage"]))
            cover_rel = resolve_rel_path(md_path, meta["coverImage"])

        companion_ref = meta.get("companionPost") or meta.get("deepDivePost") or ""
        companion_type = (
            "summary"
            if meta.get("companionPost")
            else ("deep-dive" if meta.get("deepDivePost") else "")
        )

        # Estimate reading time if absent
        word_count = len(re.findall(r"\S+", body))
        reading_time = meta.get("readingTime") or f"{max(1, round(word_count / 230))} min read"

        posts.append(
            {
                "slug": slug,
                "title": meta.get("title", slug),
                "subtitle": meta.get("subtitle", ""),
                "date": meta.get("date", ""),
                "readingTime": reading_time,
                "wordCount": word_count,
                "author": meta.get("author", "Anurag Pandey"),
                "tags": meta.get("tags", []),
                "repoUrl": meta.get("repoUrl", ""),
                "coverImage": cover_rel,
                "summary": meta.get("summary", ""),
                "baseDir": base_dir_rel,
                "mdPath": md_rel,
                "companionSlug": extract_slug_from_md_ref(companion_ref),
                "companionType": companion_type,
                "kind": "summary" if meta.get("deepDivePost") else "deep-dive",
                "body": body.strip(),
            }
        )

    if broken_images:
        print("ERROR: Broken image links detected:", file=sys.stderr)
        for md_rel, ref in broken_images:
            print(f"  - {md_rel}: {ref}", file=sys.stderr)
        sys.exit(1)

    # Sort newest first; for identical dates put deep-dive ahead of glance summary
    posts.sort(
        key=lambda p: (p["date"], 1 if p["kind"] == "deep-dive" else 0, p["slug"]),
        reverse=True,
    )

    # Write lightweight metadata manifest (without full markdown body)
    manifest = [{k: v for k, v in p.items() if k != "body"} for p in posts]
    (BLOG_DIR / "posts.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    # Write full browser bundle for zero-latency + file:// compatibility
    js_payload = (
        "// Auto-generated by blog/build_blog.py — do not edit manually.\n"
        f"window.BLOG_POSTS = {json.dumps(manifest, indent=2, ensure_ascii=False)};\n"
        "window.BLOG_BODIES = "
        + json.dumps({p["slug"]: p["body"] for p in posts}, ensure_ascii=False)
        + ";\n"
    )
    (BLOG_DIR / "posts-data.js").write_text(js_payload, encoding="utf-8")

    print(f"Built {len(posts)} blog posts with 0 broken images:")
    for p in posts:
        print(f"  - {p['slug']} ({p['date']}, {p['readingTime']}, {p['wordCount']} words)")


if __name__ == "__main__":
    build()
