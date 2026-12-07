# DexForgeVLA Blog Bundle (Website Handoff)

Self-contained Markdown blog posts and images ready to import into a GitHub Pages / Astro / Next.js / Hugo / Jekyll portfolio website.

## Contents
- `dexforgevla-deep-dive.md` — Full engineering deep-dive (~14 min read, all 11 phases, architecture Mermaid diagram, verified benchmark tables, failure post-mortems, VLA API Kit guide, and all 20 screenshots).
- `dexforgevla-glance-summary.md` — Concise 2-minute glanceable summary for visitors skimming the project.
- `images/` — All 20 PNG screenshots referenced via relative `./images/<filename>.png` paths (8.4 MB total).

## Notes for Website Integration
- Both posts include standard YAML frontmatter (`title`, `subtitle`, `slug`, `date`, `readingTime`, `author`, `tags`, `repoUrl`, `coverImage`, `summary`).
- All image links use portable relative `./images/...` paths (no local machine absolute paths).
- Cross-links between `dexforgevla-deep-dive.md` and `dexforgevla-glance-summary.md` use relative Markdown links; adjust to your site's routing format (e.g., `/blog/dexforgevla-deep-dive`) if needed.
- `dexforgevla-deep-dive.md` contains one standard Mermaid `flowchart TD` diagram block.
