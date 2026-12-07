---
title: "Hosting Live Quiz Rooms: QR Invites, Pause/Resume, Broadcasts & Live Matrix"
slug: "quizzer-hosting-live-quiz-rooms"
series: "Quizzer Complete User Guide"
part: 3
description: "Step-by-step guide to running live Quizzer sessions — inviting students via QR/code/passcode, extending timers, pausing and locking all student screens, sending live announcements, and monitoring the real-time Question Matrix."
date: "2026-12-08"
tags: ["quizzer", "live-hosting", "teachers", "websockets", "classroom"]
coverImage: "./images/16-host-live-room-matrix.png"
readingTime: "6 min read"
---

# Hosting Live Quiz Rooms: QR Invites, Pause/Resume, Broadcasts & Live Matrix

The magic of **Quizzer** happens the moment you open your **Host Room**. Everything updates in real time over WebSockets — no refreshing the browser, no guessing who is still stuck on Question 2, and no chaos when you need to pause the room for a quick announcement.

In **Part 3**, let's walk through every card, control button, and modal inside the **Host Quiz Room** from waiting lobby to final grading.

---

## 1. The Waiting Lobby (Before Starting)

When you publish a quiz (or click **Host Room** from Teacher Studio), you enter the live lobby.

![Host Waiting Lobby showing Share Room Invite QR code, Channel Code, Copy Direct Join Link, Passcode badge, Connected Students list, and Start Quiz button](./images/15-host-waiting-lobby.png)

### Top Status Bar
- **Quiz Title & Room State Badge:** Shows `Lobby` (yellow) before starting, `Live` (green) while running, and `Paused` (orange) when frozen.
- **`WebSocket Connected` pill:** Green dot confirms your live real-time connection to the room is active.
- **Metadata summary:** Question count, total duration, delivery mode (`Host-Paced Presentation` if selected), and your **Passcode pill** (`QUIZ2026`) if passcode protection is enabled.
- **`Start Quiz` button** (top-right): Starts the synchronized countdown timer and pushes the questions instantly to every connected student's screen!

### The Three Lobby Cards
1. **Share Room Invite (Left):**
   - **Scannable QR Code:** Project this on the classroom screen — students scan it with their phone camera to jump straight into the join flow with the code pre-filled.
   - **Channel Code button (e.g., `dnerzv2f6vsc`):** Click to copy the code in one click.
   - **`Copy Direct Join Link`:** Copies a ready-to-share URL you can paste into Zoom, Slack, Google Classroom, or WhatsApp.
   - **`Passcode` button** *(if set)*: Click to copy the passcode separately.
2. **Connected Students (Middle):**
   - Live counter (`Connected Students (3)`) updates automatically the instant each student joins or leaves!
   - **Refresh icon:** Manually re-syncs the participant roster if desired.
   - **Red `Remove student` icon (`UserX`):** Kick an unauthorized or duplicate user out of the room before or during the quiz.
3. **Live Activity & Announcements (Right):**
   - Shows a live chronological feed once the quiz begins, plus a broadcast bar at the top to send instant messages to every student.

---

## 2. Running the Live Quiz & Reading the Completion Matrix

Once your students are in the lobby, click **`Start Quiz`**. Your Host Room immediately transforms into a live command deck!

![Live Host Quiz Room showing countdown timer, +1m/+5m buttons, Pause Quiz, End Quiz & Grade, Connected Students with Submitted and Alert badges, Live Activity feed, and Live Question Matrix](./images/16-host-live-room-matrix.png)

### Live Header Controls
- **Live Countdown Timer (e.g., `9:53`):** Synchronized to the second across your screen and every student's device.
- **`+1m` and `+5m` buttons:** Running tight on time? Click **`+1m`** or **`+5m`** to immediately add 1 or 5 extra minutes to every student's active timer (even while paused!).
- **`Pause Quiz` (orange outline):** Opens the Pause modal to freeze the exam for everyone.
- **`End Quiz & Grade` (red button):** Immediately ends the quiz, grades every participant on the server, and publishes the final leaderboard. *(Note: if the countdown reaches `00:00`, Quizzer also auto-ends and auto-grades automatically!)*

### Host-Paced Presentation Bar *(Host-Paced Quizzes Only)*
If you configured the quiz as **Host-Paced**, an extra indigo control bar appears right beneath the header showing `Question X of N` with **`Prev Question`** and **`Next Question`** buttons — clicking them flips every connected student's screen to that exact question simultaneously!

### Reading the Live Room Cards
- **Connected Students Card:** Now displays each student's live progress (`3/5 answered`), a green **`Submitted`** pill the moment a student submits early, and an amber **`⚠️ 1`** integrity badge if a student triggered a tab-switch alert!
- **Live Activity & Announcements Card:**
  - Type any message in **`Broadcast announcement to students...`** and click **`Send`** — it immediately pops up as an indigo banner at the top of every student's screen!
  - Below the input, watch real-time entries for every answered question, early submission, tab-switch alert, and sent announcement.
- **Live Question Matrix (Bottom Full-Width Table):**
  - Displays a live **Student × Question** grid across all questions (`Q1` through `Q5`).
  - **Green checkmark:** That student's answer for that question is saved on the server.
  - **Dash (`-`):** Not answered yet.
  - **Alerts column:** Total tab-switch / focus-loss events logged for that student.
  - **Status column:** Shows either answered progress (`3/5`) or green **`Submitted`** once locked in, with an overall **`1/4 Submitted`** badge in the card header.

---

## 3. Pausing & Resuming a Live Quiz Mid-Exam

Need to clarify a typo, handle a classroom fire drill, or explain a question mid-way? Click **`Pause Quiz`**.

![Pause Live Quiz modal with optional announcement/reason field and orange Pause for Everyone button](./images/17-host-pause-modal.png)

1. Type an optional **Announcement / Reason** (for example: *"Quick clarification: for Question 4, exact integer 10 is accepted."*).
2. Click **`Pause for Everyone`**.

### What Happens Instantly When You Pause
- **Every student's screen blurs and locks** behind a full-screen pause overlay showing your note and the exact frozen timer.
- **The server rejects any answer attempts** while paused (`QUIZ_PAUSED` guard), so even tampering with browser tools cannot sneak answers through!
- **The countdown timer freezes completely** — students lose zero seconds of exam time while paused.
- On your Host Room, an unmistakable orange banner appears at the top so you never forget the room is paused:

![Host room showing orange Quiz is currently paused banner with Resume Now button and frozen timer](./images/18-host-paused-banner.png)

When you're ready to continue, click either **`Resume Now`** (inside the orange banner) or **`Resume Quiz`** (in the top toolbar). Every student's screen unlocks simultaneously and the countdown resumes from the exact frozen second!

---

## 4. Ending the Quiz

When everyone finishes (or when you're ready to wrap up), click **`End Quiz & Grade`**:
- Quizzer collects every saved answer across all participants, runs parallel server-side auto-grading (including partial credit, negative marking, numeric tolerances, and short-answer matching), saves the permanent results, broadcasts the final leaderboard to every student's screen, and opens your **Results & Analytics** page!

> **Bonus — Built-In Crash & Refresh Resilience**
> Accidentally closed your Host browser tab mid-quiz? No panic! Reopen **Teacher Studio -> Host Room** and your WebSocket reconnects with every student, timer, pause state, and completion matrix cell intact.

---

### What's Next?
Let's flip to the other side of the classroom and experience Quizzer through a **Student's eyes** — from scanning a QR code to navigating rich questions, seeing the pause screen, and submitting early!

👉 **Continue to [Part 4: Student's Complete Guide — Joining Rooms, Taking Live Quizzes & Early Submission](./04-student-experience-joining-and-taking-quizzes.md)**
