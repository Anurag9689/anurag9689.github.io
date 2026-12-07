---
title: "Teacher's Complete Guide: Creating Rich Quizzes, LaTeX Math, Media & Question Bank"
slug: "quizzer-teacher-studio-and-rich-quiz-builder"
series: "Quizzer Complete User Guide"
part: 2
description: "Learn how to use Teacher Studio, craft Google-Docs-style questions with LaTeX equations, code blocks, images, SVGs, audio, video, and PDFs, configure exam integrity, bulk import CSV/JSON, and reuse your Question Bank."
date: "2026-12-08"
tags: ["quizzer", "teachers", "rich-editor", "latex", "assessment", "tutorial"]
coverImage: "./images/08-rich-question-editor.png"
readingTime: "9 min read"
---

# Teacher's Complete Guide: Creating Rich Quizzes, LaTeX Math, Media & Question Bank

Whether you teach computer science, mathematics, physics, languages, or corporate training, plain-text multiple-choice boxes quickly hit their limits.

**Quizzer's Teacher Studio** gives instructors a clean home base plus a **Google-Docs-style question builder** that natively handles formatted text, syntax-highlighted code, live KaTeX math equations, images, SVGs, audio clips, videos, and PDF reference sheets — alongside anti-cheat controls, flexible scoring, drafts, cloning, bulk CSV/JSON import, and a reusable Question Bank.

In **Part 2**, we'll click through every button in **Teacher Studio** and the **Quiz Builder**.

---

## 1. Your Home Base: Teacher Studio

When you log in as a Teacher (or click **Teacher Studio** as an Admin), you arrive at your dashboard.

![Teacher Studio dashboard showing 3 summary KPI cards, Question Bank and Create Quiz buttons, search filter, and quiz event rows](./images/06-teacher-dashboard.png)

### Top Action Buttons
- **Question Bank:** Opens your personal library of bookmarked questions so you can browse or delete saved questions anytime.
- **Refresh:** Reloads your quiz list and latest submission counts from the server.
- **Create Quiz** (purple button): Launches a brand-new blank quiz in the rich Quiz Builder.

### Summary Cards
At a glance, three cards track your teaching activity:
1. **Total Quizzes:** Every draft, scheduled, live, and completed quiz you've created.
2. **Pending / Live / Paused:** Quizzes currently waiting in a lobby, actively running, or temporarily paused.
3. **Total Submissions Graded:** Total student attempts auto-graded across all your quizzes.

### Managing Your Quiz Events List
Use the **`Filter by title, course, or tags...`** search box at the top-right of the list to instantly narrow down dozens of quizzes by name, course code (like `CS-204`), tag, or channel code.

Each quiz card shows its status badge (`Draft`, `Pending`, `Active`, `Paused`, or `Completed`), optional course badge (`CS-301`), optional **`Passcode`** lock indicator, question count, duration, graded results count, and clickable **Channel Code** (`dnerzv2f6vsc` — click to copy straight to your clipboard!).

On the right side of each card, you get quick action buttons:
- **Edit:** Available on `Draft` and `Pending` quizzes — reopens the full Quiz Builder to modify metadata, settings, or questions before starting.
- **Host Room** (purple button): Opens the live control room with QR code, connected student list, and Start/Pause/End controls.
- **Results:** Opens the ranked leaderboard, charts, deep item analysis, and student answer review.
- **Clone Icon (`CopyPlus`):** Duplicates the entire quiz — questions, media, settings, and scoring — into a brand-new room with a fresh channel code. Ideal for running the same quiz across Section A, Section B, and Section C!
- **Delete Icon (red trash):** Removes the quiz (with a confirmation prompt so you never delete by accident).

---

## 2. Setting Up Quiz Metadata, Access & Exam Integrity

Click **Create Quiz** (or **Edit** on a draft) to enter the Quiz Studio. At the top, five quick-tool buttons help you work faster:
- **Question Bank:** Insert previously bookmarked questions directly into this quiz.
- **Import:** Bulk-upload or paste questions from JSON or CSV.
- **Export JSON:** Download your entire quiz as a portable `.json` backup file.
- **Preview:** See exactly how students will view every question before publishing.
- **Sample:** Populates a ready-made sample quiz with one click so you can test the platform in seconds.

![Create/Edit Quiz metadata card showing Quiz Title, Duration, Course, Tags, Passcode, Scheduled Start, Delivery Mode, and 8 Exam Integrity checkboxes](./images/07-create-quiz-metadata-settings.png)

### Metadata & Access Fields
- **Quiz Title (required):** Clear title shown in lobbies, student dashboards, and reports (e.g., `MATH-102: Calculus & Probability Lab`).
- **Duration (seconds):** Total countdown time for the quiz (from `10` up to `7200` seconds). Don't worry — you can always add `+1m` or `+5m` live while the quiz is running!
- **Course / Subject:** Optional tag like `CS-204` or `MATH-102` for clean filtering.
- **Tags (comma-separated):** Keywords like `midterm,trees,graphs`.
- **Room Passcode (optional):** Leave blank for open entry via channel code/QR, or set a passcode like `CALC42` so only students sitting in your classroom can join.
- **Scheduled Start (optional):** Optional date/time label shown on your Teacher Studio list.

### Delivery Mode (Radio Buttons)
- **Self-Paced:** Students move freely across all questions (`Previous` / `Next` / Question Navigator) under one shared countdown timer. Best for exams and assessments.
- **Host-Paced:** Presentation style! Students see only the question you are currently displaying, and you advance everyone together using **Prev Question / Next Question** controls in the Host Room. Best for live lectures and classroom polls.

### The 8 Exam Integrity & Visibility Toggles
| Checkbox | What It Does |
|---|---|
| **Allow post-quiz student answer review** | Lets students see which questions they got right or wrong once the quiz ends. *(Can be toggled live anytime on the Results page!)* |
| **Show correct answers in review** | Reveals the answer keys alongside the student's choices during review. |
| **Show solution explanations** | Displays your rich worked explanations after completion. |
| **Show full class leaderboard** | When checked, students see the ranked class scoreboard; when unchecked, students see only their own score & rank for privacy. |
| **Shuffle question order per student** | Randomizes question order uniquely for each student (deterministically, so refreshing their page never scrambles their order mid-quiz!). |
| **Shuffle MCQ/MSQ option order** | Randomizes answer choices uniquely per student to prevent shoulder-surfing. |
| **Track tab switches & focus loss** | Automatically detects when a student leaves the quiz tab or switches windows and sends a live alert badge straight to your Host Room and final report! |
| **Restrict copy/paste & right-click** | Disables text selection, right-click, copy, and cut on active question cards. |

---

## 3. The Google-Docs-Style Rich Question Editor

Scroll down to any question card to see Quizzer's full document-style editor. At the top of every question card, you can:
- Switch the **Question Type** dropdown (`MCQ`, `MSQ`, `True / False`, `Numeric`, or `Short Answer`).
- Set **`Pts`** (positive marks awarded for a correct answer).
- Set **`-Neg`** (optional negative marking deducted for wrong answers — leave at `0` for no penalty).
- Click the **Bookmark icon** to save this question to your **Question Bank** for future quizzes.
- Click the **Trash icon** to remove the question.

![Rich Question Editor showing full formatting toolbar, inline LaTeX math, embedded Binary Search Tree SVG diagram, and MCQ options](./images/08-rich-question-editor.png)

### Every Toolbar Button Explained (Left to Right)
1. **Text Structure (`H1`, `H2`):** Add large or medium section headings inside long case-study questions.
2. **Typography (`B`, `I`, `U`, `S`, `x₂`, `x²`):** Bold, Italic, Underline, Strikethrough, Subscript (great for chemical formulas like `H₂O`), and Superscript (`2¹⁰`).
3. **Color Swatch & Highlighter:** Change text color or apply yellow marker highlights to emphasize key phrases like *"Select all"* or *"NOT"*.
4. **Alignment (Left / Center / Right):** Align headings, text, or instructions cleanly.
5. **Lists & Quotes:** Bullet lists, numbered lists, and indented blockquotes.
6. **Code Block (`</>`):** Inserts a dark, syntax-highlighted programming code block (powered by `lowlight`) — ideal for Python, Go, JavaScript, C++, or SQL snippets.
7. **Table (`Grid` icon):** Inserts a clean `3×3` header table right inside the question prompt.
8. **`Σ Math`:** Opens the **Insert LaTeX Formula** modal (detailed below).
9. **Quick Media Uploads (Color-coded icons):**
   - **Green Image icon:** Upload PNG, JPG, GIF, WEBP, or SVG diagrams directly from your computer.
   - **Amber Audio icon:** Upload MP3, WAV, OGG, or M4A listening clips.
   - **Red Video icon:** Upload MP4/WebM video or embed a YouTube/Vimeo link.
   - **Blue PDF icon:** Upload a PDF document that renders inline inside the question.
   - **Upload arrow icon:** Opens the **Universal Media Modal** for URL embeds, custom width, captions, and audio play-count limits.
10. **Undo / Redo (far right):** Step backward or forward through edits anytime.

> **Pro Tip — Drag & Drop or Paste Directly!**
> You don't even have to click an upload button for images or screenshots. Just **drag a file** from your desktop onto the editor — or press **`Ctrl+V` / `Cmd+V`** after taking a screenshot — and Quizzer automatically uploads and inserts it!

---

## 4. Writing Beautiful Math with the LaTeX Modal

Click **`Σ Math`** on the toolbar (or click any existing rendered formula inside the editor to edit it!) to open the interactive **Insert LaTeX Formula** window.

![Insert LaTeX Formula modal showing 8 quick math snippet buttons, LaTeX textarea, Display mode toggle, and Live KaTeX Preview](./images/09-latex-math-modal.png)

### How to Use It
- **One-Click Math Snippets:** Don't remember LaTeX syntax? Click `a/b`, `√x`, `x²`, `Σ`, `∫`, `lim`, `α β θ π`, or `≤ ≥ ≠` to insert ready-made templates instantly.
- **Display mode checkbox:** Leave unchecked for **inline math** (flows inside a sentence like $O(n)$), or check it for a **centered block equation** on its own line.
- **Live KaTeX Preview:** Updates on every keystroke so you know your equation looks sharp before clicking **Insert Equation**.

---

## 5. Uploading or Embedding Universal Media

Click the **Upload** toolbar icon (or **Video** icon) to open the **Insert Media** modal.

![Insert Media modal showing file upload drop box, Media Type selector, Display Width, Media URL, Title, and Caption inputs](./images/10-media-upload-modal.png)

- **Upload from computer (`Choose File`):** Directly uploads Images, SVGs (safely sandboxed on the server), Videos, Audio, or PDFs (up to `25 MB` per file) and saves them to your platform Media Library.
- **Embed via URL:** Switch **Media Type** to `YouTube / Vimeo Embed`, `Image`, `SVG Vector`, `Video File`, `Audio Clip`, or `PDF Document`, paste the link, and set:
  - **Display Width:** Choose `25%`, `50%`, `75%`, or `100%` (you can also resize any inserted media block right inside the editor!).
  - **Title & Caption:** Optional descriptive text shown underneath the media.
  - **Max Playback Count** *(when Media Type = Audio)*: Limit listening-comprehension clips to e.g. `2` plays per student (`0` = unlimited)!

---

## 6. All 5 Question Types, Flexible Scoring & Worked Explanations

Quizzer automatically grades **all five question types** the instant a quiz finishes:

![Question 2 in the builder showing MSQ type selector, display LaTeX equation, syntax-highlighted Python code block, Partial credit toggle, Math/Img rich option buttons](./images/11-question-types-and-scoring.png)

1. **MCQ (Single Choice):** Select 1 correct radio button. Supports positive marks (`Pts`) and negative marking (`-Neg`).
2. **MSQ (Multi-Select):** Check multiple correct boxes. Toggle **`Partial credit`** on to award proportional credit when a student picks some (but not all) correct choices without selecting wrong ones!
3. **True / False:** Instant two-option (`True` / `False`) question.
4. **Numeric:** Enter the exact **Correct Numeric Answer** plus an optional **`Accepted Tolerance (±)`** (for example, `3.14` with `±0.02` accepts anything from `3.12` to `3.16`).
5. **Short Answer:** Type one or more accepted responses separated by semicolons `;` (e.g., `101; 101 Switching Protocols`). Optionally enable **`Case sensitive match`** or **`Regular Expressions`** for advanced grading!

### Bonus Option & Explanation Features
- **`Math/Img` button on every option:** Need an equation, code snippet, or small image *inside* an answer choice? Click **`Math/Img`** on any MCQ/MSQ option row to upgrade that option into a compact Rich Editor!
- **Add Post-Quiz Solution Explanation (optional):** Click this link at the bottom of any question card to write a rich worked explanation (with math & diagrams) that students see after the quiz ends if you enable *Show solution explanations*.

---

## 7. Bulk Import (CSV / JSON), Live Preview & Question Bank

Already have 50 questions in a spreadsheet or JSON bank? Save hours with Quizzer's productivity modals!

### Bulk Import Questions (JSON / CSV)
Click **`Import`** at the top of the Quiz Studio:

![Bulk Import Questions modal with CSV Template download button, Choose File button, CSV textarea, Append/Replace radios, and Import Questions button](./images/12-bulk-import-modal.png)

- Click **`CSV Template`** to download a ready-to-fill spreadsheet template.
- Click **`Choose File`** (`.csv`, `.json`, or `.txt`) or paste rows straight into the box.
- Choose **`Append to quiz`** (adds to your existing questions) or **`Replace existing questions`**, then click **`Import Questions`**.

### Student Preview Modal
Click **`Preview`** anytime to double-check how every formula, diagram, code block, and option will look through a student's eyes (with correct options highlighted in soft green for your quick check!):

![Student Preview modal displaying rendered Question 1 with Binary Search Tree SVG diagram and highlighted correct answer](./images/13-student-preview-modal.png)

### Insert From Question Bank
Click **`Question Bank`** to pull in any question you previously bookmarked across other quizzes — just click **`+ Add`** on any card to drop a fresh copy into your current quiz!

![Insert From Question Bank modal showing 3 saved questions across CS-204 and CS-301 with Add buttons](./images/14-question-bank-modal.png)

---

## 8. Saving as Draft vs. Publishing Live

At the bottom of the Quiz Studio, you have three clean buttons:
- **`+ Add Question`:** Appends another blank question card.
- **`Save as Draft`:** Saves all your work privately without opening a live room yet. You can come back from Teacher Studio and edit it anytime.
- **`Publish & Open Host Lobby`:** Publishes your quiz, generates a unique **Channel Code** and **QR Code**, and takes you straight into the **Host Room**!

---

### What's Next?
Your quiz is built and published — now let's invite students, start the countdown, pause mid-exam, broadcast announcements, and watch the live completion matrix light up!

👉 **Continue to [Part 3: Hosting Live Quiz Rooms — QR Invites, Pause/Resume, Broadcasts & Live Matrix](./03-hosting-live-quiz-rooms.md)**
