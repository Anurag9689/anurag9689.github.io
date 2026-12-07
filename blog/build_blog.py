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
import re
import sys
from collections import Counter
from pathlib import Path

BLOG_DIR = Path(__file__).resolve().parent
POSTS_ROOT = BLOG_DIR / "posts"


def parse_inline_list(val: str):
    """Parse YAML inline array like ["a", "b"] or [a, b]."""
    try:
        parsed = json.loads(val)
        if isinstance(parsed, list):
            return [str(x).strip() for x in parsed]
    except Exception:
        pass
    inner = val.strip()[1:-1].strip()
    if not inner:
        return []
    return [item.strip().strip('"').strip("'") for item in inner.split(",") if item.strip()]


def parse_frontmatter(raw_text: str):
    """Parse YAML frontmatter (scalars, ints, bools, inline arrays, dash lists)."""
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
                if val.startswith("[") and val.endswith("]"):
                    val = parse_inline_list(val)
                elif (val.startswith('"') and val.endswith('"')) or (
                    val.startswith("'") and val.endswith("'")
                ):
                    val = val[1:-1]
                elif val.lower() in ("true", "false"):
                    val = val.lower() == "true"
                elif re.fullmatch(r"-?\d+", val):
                    val = int(val)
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

        # Verify all relative image & HTML media references inside Markdown body
        for img_match in re.finditer(r"!\[[^\]]*\]\(([^)]+)\)", body):
            img_ref = img_match.group(1).strip().split()[0]
            if not img_ref.startswith(("http://", "https://", "/")):
                target = (md_path.parent / img_ref).resolve()
                if not target.exists():
                    broken_images.append((md_rel, img_ref))

        for html_ref_match in re.finditer(r'(?:src|poster|href)="(\./[^"]+)"', body):
            ref = html_ref_match.group(1).strip()
            if ref.endswith(".md"):
                continue
            target = (md_path.parent / ref).resolve()
            if not target.exists():
                broken_images.append((md_rel, ref))

        cover_rel = ""
        if meta.get("coverImage"):
            cover_target = (md_path.parent / meta["coverImage"]).resolve()
            if not cover_target.exists():
                broken_images.append((md_rel, meta["coverImage"]))
            cover_rel = resolve_rel_path(md_path, meta["coverImage"])

        demo_video_rel = ""
        if meta.get("demoVideo"):
            v_target = (md_path.parent / meta["demoVideo"]).resolve()
            if not v_target.exists():
                broken_images.append((md_rel, meta["demoVideo"]))
            demo_video_rel = resolve_rel_path(md_path, meta["demoVideo"])

        teaser_video_rel = ""
        if meta.get("teaserVideo"):
            tv_target = (md_path.parent / meta["teaserVideo"]).resolve()
            if not tv_target.exists():
                broken_images.append((md_rel, meta["teaserVideo"]))
            teaser_video_rel = resolve_rel_path(md_path, meta["teaserVideo"])

        companion_ref = meta.get("companionPost") or meta.get("deepDivePost") or ""
        companion_type = (
            "summary"
            if meta.get("companionPost")
            else ("deep-dive" if meta.get("deepDivePost") else "")
        )

        word_count = len(re.findall(r"\S+", body))
        reading_time = meta.get("readingTime") or f"{max(1, round(word_count / 230))} min read"
        series = meta.get("series", "")
        part = meta.get("part") if isinstance(meta.get("part"), int) else None

        if series:
            kind = "series"
        elif meta.get("deepDivePost"):
            kind = "summary"
        else:
            kind = "deep-dive"

        summary = meta.get("summary") or meta.get("description") or ""

        posts.append(
            {
                "slug": slug,
                "fileName": md_path.name,
                "title": meta.get("title", slug),
                "subtitle": meta.get("subtitle", ""),
                "date": str(meta.get("date", "")),
                "readingTime": reading_time,
                "wordCount": word_count,
                "author": meta.get("author", "Anurag Pandey"),
                "tags": meta.get("tags", []),
                "repoUrl": meta.get("repoUrl", ""),
                "releaseUrl": meta.get("releaseUrl", ""),
                "coverImage": cover_rel,
                "demoVideo": demo_video_rel,
                "teaserVideo": teaser_video_rel,
                "summary": summary,
                "baseDir": base_dir_rel,
                "mdPath": md_rel,
                "series": series,
                "part": part,
                "seriesTotal": 0,
                "companionSlug": extract_slug_from_md_ref(companion_ref),
                "companionType": companion_type,
                "kind": kind,
                "body": body.strip(),
            }
        )

    if broken_images:
        print("ERROR: Broken image links detected:", file=sys.stderr)
        for md_rel, ref in broken_images:
            print(f"  - {md_rel}: {ref}", file=sys.stderr)
        sys.exit(1)

    # Populate seriesTotal for multi-part series
    series_counts = Counter(p["series"] for p in posts if p["series"])
    for p in posts:
        if p["series"]:
            p["seriesTotal"] = series_counts[p["series"]]

    # Sort: newest date first; non-series deep-dive/summary first, then series in ascending part order (Part 1 -> 6)
    def sort_key(p):
        date_key = p["date"] or "0000-00-00"
        # Group non-series ahead of series on identical date; inside series sort part ascending
        if p["series"]:
            return (date_key, 0, p["series"], p["part"] if p["part"] is not None else 999)
        kind_rank = 2 if p["kind"] == "deep-dive" else 1
        return (date_key, kind_rank, p["slug"], 0)

    # Sort date descending while preserving part ascending inside each series
    unique_dates = sorted({p["date"] for p in posts}, reverse=True)
    ordered = []
    for dt in unique_dates:
        day_posts = [p for p in posts if p["date"] == dt]
        standalone = [p for p in day_posts if not p["series"]]
        standalone.sort(key=lambda p: (0 if p["kind"] == "deep-dive" else 1, p["slug"]))
        series_posts = [p for p in day_posts if p["series"]]
        series_posts.sort(key=lambda p: (p["series"], p["part"] if p["part"] is not None else 999))
        ordered.extend(standalone)
        ordered.extend(series_posts)
    posts = ordered

    manifest = [{k: v for k, v in p.items() if k != "body"} for p in posts]
    (BLOG_DIR / "posts.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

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
        extra = f" [Part {p['part']}/{p['seriesTotal']} — {p['series']}]" if p["series"] else ""
        print(f"  - {p['slug']} ({p['date']}, {p['readingTime']}, {p['wordCount']} words){extra}")


if __name__ == "__main__":
    build()
