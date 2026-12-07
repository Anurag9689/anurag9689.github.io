---
title: "Admin Command Center: Full Platform Supervision Without Clutter"
slug: "quizzer-admin-command-center"
series: "Quizzer Complete User Guide"
part: 6
description: "A complete tour of Quizzer's hierarchical Admin Command Center — live cross-teacher Co-Host takeover, People & Activity Inspector, global Quiz & Result management, Media Library, and platform Audit Trail."
date: "2026-12-08"
tags: ["quizzer", "admin", "governance", "moderation", "audit-logs", "tutorial"]
coverImage: "./images/29-admin-overview.png"
readingTime: "7 min read"
---

# Admin Command Center: Full Platform Supervision Without Clutter

Platform administrators need total power — the ability to monitor every live exam, step in if a teacher loses internet mid-quiz, fix a student's role or score, clean up uploaded media, and audit who changed what — **without** drowning in a chaotic mega-dashboard.

**Quizzer's Admin Command Center** organizes everything into a clean **collapsible left-sidebar hierarchy** with seven focused workspaces, plus instant **"Act As Any Role"** shortcuts (`Create Quiz`, `Teacher Studio`, `Join Room (Test)`) so an Admin can also do everything a Teacher or Student can do in one click!

In the final part of our guide (**Part 6**), let's tour all seven Admin workspaces.

---

## 1. Platform Overview (`/admin/overview`)

Signing in as an Admin opens **Platform Overview** — your instant executive health check.

![Admin Platform Overview showing collapsible Admin Hierarchy sidebar with Act As Any Role shortcuts, 4 clickable KPI cards, and Recent Platform Audit Events](./images/29-admin-overview.png)

### Sidebar & Top Controls
- **Collapsible Sidebar (`<` chevron):** Click to collapse the sidebar into sleek icons for extra horizontal screen space on wide tables (on mobile screens, it automatically becomes a scrollable top pill bar!).
- **7 Dedicated Workspaces:** `Overview`, `Live Rooms`, `People`, `All Quizzes`, `Results`, `Media Library`, and `Audit Logs`.
- **Act As Any Role (bottom of sidebar):** Quick links to **`Create Quiz`**, **`Teacher Studio`**, and **`Join Room (Test)`**.
- **Top Actions:** **`Refresh`** reloads live metrics; **`Create Quiz`** launches the Quiz Studio immediately.

### Four Clickable KPI Cards
Each card summarizes platform health and clicks straight into its detail page:
1. **Live Rooms:** Count of open WebSocket rooms plus connected students & hosts -> clicks to **Live Rooms**.
2. **Active Accounts:** Total active users broken down by teachers & students -> clicks to **People**.
3. **Quizzes:** Total quizzes broken down by `live`, `paused`, and `done` -> clicks to **All Quizzes**.
4. **Results & Media:** Total graded submissions plus uploaded media file count & storage size -> clicks to **Media Library**.

Below the cards sits **`Recent Platform Audit Events`** with a **`View Full Trail`** shortcut to inspect all activity.

---

## 2. Live Quiz Operations (`/admin/live`)

This is every administrator's superpower during live exam hours.

![Admin Live Quiz Operations table showing 2 live rooms across different teachers with Pending/Paused state badges, connected counts, and Co-Host, Resume, and End controls](./images/30-admin-live-rooms.png)

### What You Can Do Here
- See **every active, paused, or lobby WebSocket room across all teachers** in one real-time table (Quiz title, Host name & email, Channel code, State badge, and live connected student/host counts).
- **`Co-Host` button:** Click to jump directly into *any* teacher's live Host Room! You get full live controls (start, pause, resume, extend timer, kick students, broadcast announcements, view Live Question Matrix) along with an unmistakable **`Co-Host (Admin)`** badge in the room header — without ever kicking out the original teacher!
- **Remote `Pause` / `Resume`:** Freeze or unfreeze any live exam directly from the table without even opening the room.
- **Remote `End`:** Emergency force-end and grade any stuck room (protected by a confirmation dialog).
- **`Refresh Rooms`:** Pulls the latest live socket counts on demand.

---

## 3. People & Role Directory (`/admin/people`)

Manage every user account across your school or organization from one searchable directory.

![Admin People & Role Directory showing All/Admins/Teachers/Students/Archived filter pills, search box, Create User button, and user table with Inspect, Edit, and Delete icons](./images/31-admin-people.png)

### Every Control Explained
- **Role Filter Pills:** Instantly switch between **`All`**, **`Admins`**, **`Teachers`**, **`Students`**, and **`Archived`** (soft-deleted accounts).
- **Search Input (`Search name or email...`):** Filter accounts live as you type.
- **`+ Create User` button:** Manually provision a verified Student, Teacher, or Admin account (no OTP round-trip needed).
- **Row Actions (right side of each user):**
  - **Eye Icon (`Inspect User Activity`):** Opens the **User Activity Inspector** modal (shown below!) displaying every quiz hosted by that user and every quiz attempt & score they've earned!
  - **Pencil Icon (`Edit User`):** Update a user's email, promote/demote their role (e.g., Student -> Teacher), or reset their password.
  - **Trash Icon / `Restore` button:** Soft-deletes an account cleanly (preserving historical scores) — and you can bring any archived account right back from the **`Archived`** pill by clicking **`Restore`**!

![Admin User Activity Inspector modal for Aarav Sharma showing Hosted Quizzes and Quiz Attempts with scores](./images/32-admin-user-inspector-modal.png)

---

## 4. All Quiz Events (`/admin/quizzes`)

Browse, search, and moderate every quiz created by any instructor on the platform.

![Admin All Quiz Events directory showing status filter tabs, search bar, and all 4 quizzes across teachers with action buttons](./images/33-admin-quizzes.png)

- **Status Filter Tabs:** `All`, `Draft`, `Pending`, `Active`, `Paused`, `Completed`, and `Deleted`.
- **Search Box:** Find any quiz by title or channel code.
- **Actions on Every Quiz:** Open as **Co-Host**, view **Results**, **Clone** into a fresh room, **Rename** the quiz title, or soft-delete / **Restore** archived quizzes.

---

## 5. Global Event Results (`/admin/results`)

Need to inspect, grant bonus credit, or archive an individual student's graded submission across any quiz?

![Admin Global Event Results table showing all graded submissions with student name, quiz event, score, active state, and View Results, Override Score, and Delete actions](./images/34-admin-results.png)

- Filter instantly by student name, email, or quiz title.
- **Chart Icon (`View Quiz Results`):** Jumps straight to that quiz's full Analytics & Answer Review page.
- **Pencil Icon (`Override Score`):** Opens a modal to adjust a participant's score (for example, awarding partial credit after a grading appeal — automatically logged in the Audit Trail!).
- **Trash / `Restore`:** Soft-delete or restore any result entry safely.

---

## 6. Media Library (`/admin/media`)

Keep storage tidy and inspect every file uploaded across the entire platform.

![Admin Media Library showing ALL/IMAGE/SVG/VIDEO/AUDIO/PDF filter pills and visual preview cards for uploaded PDF, PNG, and SVG files with Copy URL and Delete buttons](./images/35-admin-media-library.png)

- **Type Filter Bar:** Filter by **`ALL`**, **`IMAGE`**, **`SVG`**, **`VIDEO`**, **`AUDIO`**, or **`PDF`**.
- **Visual Asset Cards:** Displays thumbnail previews for images and SVGs, clear type icons for PDFs/audio/video, exact file size (`2.1 KB`, `355.3 KB`), MIME type, and uploader owner ID.
- **`Copy URL`:** Copies the asset's permanent `/media/{uuid}` link so it can be reused in other questions.
- **Red Trash Icon:** Permanently deletes unused or inappropriate uploads from both disk and database (with confirmation prompt).

---

## 7. Audit Trail (`/admin/audit`)

Complete accountability for every critical action taken on Quizzer.

![Admin Audit Trail table showing chronological log entries with Time, Actor, Action badges like Quiz.Pause, Quiz.Resume, Quiz.Announcement, Bank.Create, Media.Upload, Target, and JSON Details](./images/36-admin-audit-logs.png)

- Automatically records timestamps, actor emails, action badges (`Quiz.Create`, `Quiz.Pause`, `Quiz.Resume`, `Quiz.Announcement`, `Quiz.End`, `Bank.Create`, `Media.Upload`, `User.Update`, `Result.Update`, and more), target record IDs, and structured JSON details!
- Filter by exact action name (for example, typing `quiz.pause` shows every exam pause across the platform along with each host's stated pause reason!).

---

## Ready to Try Quizzer?

You've just toured every screen, button, and workflow of the **Quizzer** platform!
- **Try it live:** [https://quizzer.feignbird.live](https://quizzer.feignbird.live)
- **Explore the full guide series:** Return to the [Blog Series Index](./README.md) to jump to any chapter:
  1. [Getting Started, Roles & Accounts](./01-getting-started-and-accounts.md)
  2. [Teacher Studio & Rich Quiz Builder](./02-teacher-studio-and-rich-quiz-builder.md)
  3. [Hosting Live Quiz Rooms](./03-hosting-live-quiz-rooms.md)
  4. [Student Experience & Live Quizzes](./04-student-experience-joining-and-taking-quizzes.md)
  5. [Results, Item Analysis & Review](./05-results-item-analysis-and-review.md)
  6. **Admin Command Center** *(you are here)*
