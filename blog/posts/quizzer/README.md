# Quizzer Platform — Complete User Guide & Blog Series

Welcome to the **Quizzer** blog series! This folder contains **6 easy-to-read, step-by-step illustrated blog posts** plus **36 high-resolution screenshots** covering every screen, button, setting, and real-time feature of the [Quizzer](https://quizzer.feignbird.live) online quiz platform.

---

## Series Table of Contents

| Part | File | Title | Focus | Screenshots |
|---|---|---|---|---|
| **Part 1** | [`01-getting-started-and-accounts.md`](./01-getting-started-and-accounts.md) | **Meet Quizzer: Getting Started, Roles & Accounts** | Landing page, Sign Up, 6-digit OTP verification, Sign In, Password Reset, Profile & multi-tab testing | `01` – `05` |
| **Part 2** | [`02-teacher-studio-and-rich-quiz-builder.md`](./02-teacher-studio-and-rich-quiz-builder.md) | **Teacher's Complete Guide: Creating Rich Quizzes, Math, Media & Question Bank** | Teacher Studio, quiz metadata, 8 integrity settings, Google-Docs rich editor, KaTeX LaTeX, Image/SVG/Audio/Video/PDF uploads, all 5 question types, Bulk Import, Preview & Question Bank | `06` – `14` |
| **Part 3** | [`03-hosting-live-quiz-rooms.md`](./03-hosting-live-quiz-rooms.md) | **Hosting Live Quiz Rooms: QR Invites, Pause/Resume, Broadcasts & Live Matrix** | Waiting lobby, QR & passcode invites, Start Quiz, `+1m`/`+5m` extensions, Pause & Resume lockout, Host-Paced slides, Live Broadcasts, Live Question Matrix & End Quiz | `15` – `18` |
| **Part 4** | [`04-student-experience-joining-and-taking-quizzes.md`](./04-student-experience-joining-and-taking-quizzes.md) | **Student's Complete Guide: Joining Rooms, Taking Live Quizzes & Early Submission** | Student Dashboard, Join with code/passcode, Waiting Lobby, Rich Question UI, Navigator & Flagging, Keyboard shortcuts, Pause screen, Early Submit modal & Live Leaderboard | `19` – `25` |
| **Part 5** | [`05-results-item-analysis-and-review.md`](./05-results-item-analysis-and-review.md) | **Results, Deep Item Analysis & Post-Quiz Student Review** | Live student visibility toggles, Score & Accuracy charts, Integrity Alerts, Ranked Leaderboard, CSV/PDF export, Deep Item Analysis (difficulty & response distribution) & Answer Review | `26` – `28` |
| **Part 6** | [`06-admin-command-center.md`](./06-admin-command-center.md) | **Admin Command Center: Full Platform Supervision Without Clutter** | Collapsible sidebar hierarchy, Overview KPIs, Live Rooms & Co-Host takeover, People & Activity Inspector, All Quizzes, Global Results override, Media Library & Audit Trail | `29` – `36` |

---

## Notes for Website Integration (For Your GitHub Site Agent)

- **Format:** Standard GitHub-Flavored Markdown (`.md`) with clean **YAML frontmatter** (`title`, `slug`, `series`, `part`, `description`, `date`, `tags`, `coverImage`, `readingTime`) compatible with Astro, Next.js/MDX, Hugo, Jekyll, Eleventy, and Docusaurus.
- **Images:** All 36 PNG screenshots live in [`./images/`](./images/) (`01-home-landing.png` through `36-admin-audit-logs.png`) and are referenced via relative paths `./images/<filename>.png`.
  - If your website stores static assets in `/public/images/quizzer/` or `/assets/blog/quizzer/`, simply copy `./images/*` there and replace `./images/` with your site's base image path.
- **Live Demo Link:** All posts reference the live production app at **`https://quizzer.feignbird.live`**.
- **Privacy:** Every screenshot was captured on an isolated local demo instance with fictional classroom personas (`Dr. Elena Vance`, `Prof. Marcus Chen`, `Dr. Priya Nair`, `Aarav Sharma`, `Sophia Martinez`, `Liam O'Connor`, `Maya Lin`, `Noah Patel`) — zero real credentials or private user data appear anywhere in this folder.
