# DexForgeVLA Blog Bundle (Website Handoff)

Self-contained Markdown blog posts, web-optimized H.264 walkthrough videos, and high-res screenshots ready to import into a GitHub Pages / Astro / Next.js / Hugo / Jekyll portfolio website.

## Contents
- `dexforgevla-deep-dive.md` — Full engineering deep-dive (~14 min read, embedded 49s cursor-highlighted walkthrough video, architecture Mermaid diagram, verified benchmark tables, failure post-mortems, VLA API Kit guide, and 20 screenshots).
- `dexforgevla-glance-summary.md` — Concise 2-minute glanceable summary with an embedded 27s cursor-highlighted teaser loop.
- `videos/` — Browser-ready H.264 (`yuv420p`, `+faststart`, `1280×720`, 24 FPS) MP4 demos with animated mouse cursor, glowing click-ripple highlights, and chapter badges:
  - `videos/dexforgevla-walkthrough.mp4` (`4.80 MB`, `49.0 s` — full 5-chapter studio tour)
  - `videos/dexforgevla-teaser.mp4` (`3.49 MB`, `27.8 s` — punchy highlight loop)
- `images/` — All 20 PNG screenshots (`8.4 MB` total) referenced via relative `./images/<filename>.png` paths.

## Notes for Website Integration
- Both posts include standard YAML frontmatter (`title`, `subtitle`, `slug`, `date`, `readingTime`, `author`, `tags`, `repoUrl`, `releaseUrl`, `coverImage`, `demoVideo`, `summary`).
- Videos are embedded with standard HTML5 `<video controls playsinline muted loop poster="./images/...">` blocks (works directly in Astro, Next.js/MDX, Hugo, Jekyll, and GitHub Pages).
- All media links use portable relative `./videos/...` and `./images/...` paths (zero local machine absolute paths).
- `dexforgevla-deep-dive.md` contains one standard Mermaid `flowchart TD` diagram block.
