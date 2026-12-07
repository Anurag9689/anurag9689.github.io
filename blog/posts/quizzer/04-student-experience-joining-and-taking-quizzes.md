---
title: "Student's Complete Guide: Joining Rooms, Taking Live Quizzes & Early Submission"
slug: "quizzer-student-experience-joining-and-taking-quizzes"
series: "Quizzer Complete User Guide"
part: 4
description: "Everything students need to know about Quizzer — the Student Dashboard, joining via code/QR/passcode, navigating rich questions with keyboard shortcuts and flags, handling live pauses, and submitting early."
date: "2026-12-08"
tags: ["quizzer", "students", "live-quiz", "tutorial", "ux"]
coverImage: "./images/22-student-taking-quiz-rich.png"
readingTime: "6 min read"
---

# Student's Complete Guide: Joining Rooms, Taking Live Quizzes & Early Submission

Taking a timed quiz can be stressful enough without worrying about lost answers, confusing navigation, or clunky forms. **Quizzer** was designed from the ground up to keep students calm, focused, and always in sync — saving every answer instantly over WebSockets and restoring everything even if your Wi-Fi hiccups or you refresh the page.

In **Part 4**, we walk through every student screen from dashboard to final leaderboard.

---

## 1. The Student Dashboard

Right after signing in as a Student, you land on your personal **Student Dashboard**.

![Student Dashboard displaying Quick Join channel code card, 3 performance stats cards, and Past Quiz Attempts table with Leaderboard links](./images/19-student-dashboard.png)

### Every Section & Button Explained
- **`Join Live Quiz` button (top-right):** Opens the dedicated Join Quiz screen.
- **Quick Join Card (`Join a quiz with channel code`):** Paste or type the room code your instructor shared (e.g., `dnerzv2f6vsc`) and click **`Join Room →`** to jump right in.
- **Performance Summary Cards:**
  - **Quizzes Completed:** Total quizzes you've finished.
  - **Average Score:** Your mean score across all completed quizzes.
  - **Personal Best:** Your highest single-quiz score.
- **Past Quiz Attempts Table:** Lists every quiz you've taken along with its channel code, status badge, correct count (`5 / 5`), score, and a **`Leaderboard`** button that opens the full results & post-quiz answer review page (whenever your teacher enables review). Click **`Refresh`** anytime to pull newly published scores.

---

## 2. Joining a Live Quiz (Code, QR Link & Passcode)

Whether you clicked **Join Quiz**, scanned your instructor's QR code, or pasted a direct join link, you arrive at **Join Live Quiz**.

![Join Live Quiz form with Channel Code input, expanded Room Passcode field, and Enter Quiz Lobby button](./images/20-student-join-passcode.png)

### How to Enter a Room
1. **Channel Code:** Enter the code shown on your teacher's screen (auto-filled automatically if you scanned a QR code or clicked a direct link!).
2. **Room Passcode (optional):** If your teacher locked the room with a passcode, either click **`Room requires a passcode?`** before joining or simply hit submit — Quizzer will automatically reveal the **Room Passcode** input for you.
3. Click **`Enter Quiz Lobby →`** to join! *(If the quiz already finished, Quizzer smoothly redirects you straight to the final Results page.)*

---

## 3. The Waiting Lobby

If your teacher hasn't started the quiz yet, you'll wait peacefully inside the **Waiting Lobby**.

![Student Waiting Lobby showing Pending badge, quiz title, channel code, green Connected status pill, and Leave Lobby button](./images/21-student-waiting-lobby.png)

- Look for the green Wi-Fi pill: **`Connected · Questions will appear automatically`**.
- You don't need to refresh! The instant your instructor clicks **Start Quiz**, your screen transitions automatically to Question 1 with the synchronized countdown timer.
- Need to step out before it starts? Click **`Leave Lobby`**.

---

## 4. Taking a Live Quiz (Every Feature & Button)

Once the quiz starts, you see a clean, distraction-free exam workspace built for speed and clarity.

![Student actively taking a live quiz showing Host Announcement banner, live timer, Submit Quiz button, Question Navigator pills with green check and amber flag, inline LaTeX math, Binary Search Tree SVG diagram, and MCQ choices](./images/22-student-taking-quiz-rich.png)

### Top Banners & Control Bar
- **Live Host Announcement Banner (Indigo, top):** Whenever your instructor broadcasts a message during the quiz, it slides in here (with an `×` button to dismiss once you've read it).
- **Header Bar:**
  - **Live Sync Status:** Green **`Live sync on`** confirms real-time saving (if your internet briefly drops, Quizzer automatically reconnects with backoff and restores your `saved_answers`!).
  - **Progress Summary:** Shows `Answered 3 of 5 · 1 flagged` at a glance.
  - **Countdown Timer (`09:54`):** Color-coded for clarity — slate gray normally, **amber** under 60 seconds, and **red** during the final 15 seconds.
  - **`Submit Quiz` (purple button):** Opens the Early Submission confirmation modal once you're done.
  - **`Leave`:** Exits the room (with a confirmation warning — your already-saved answers remain safely recorded on the server).

### The Question Navigator Strip
Right below the header bar sits a numbered button strip (`1`, `2`, `3`, `4`, `5`) showing your status across every question:
- **Solid Indigo (`1`):** The question you're viewing right now.
- **Amber with Flag (`2 ⚑`):** Marked for review so you remember to double-check it before submitting!
- **Soft Green with Checkmark (`3 ✓`):** Answered and confirmed saved by the server.
- **White (`4`, `5`):** Not answered yet.
*(In Self-Paced mode, click any number to jump straight to that question! In Host-Paced mode, the instructor controls which question is active.)*

### Inside the Question Card
- **Badges:** Shows `QUESTION 1 OF 5`, question type (`MCQ`, `MSQ`, `TRUE FALSE`, `NUMERIC`, or `SHORT ANSWER`), positive points (`10 Pts`), and any negative marking warning (`-2 Wrong`).
- **`Flag` button (top-right of card):** Toggle a review flag on or off for the current question.
- **Save Indicator (`Saved` / `Syncing...` / `Not answered`):** Every MCQ/MSQ click saves immediately; Numeric and Short Answer inputs auto-save smoothly after a short typing pause (or immediately when you click **`Save Answer`**).
- **Rich Content & Media:** View crisp LaTeX math equations, dark syntax-highlighted code blocks, zoomable diagrams/images (click any image to open a full-screen lightbox!), audio players (with remaining play count if limited), video embeds, and collapsible inline PDF viewers.
- **Navigation Footer:** Click **`← Previous`** / **`Next →`**, or simply press your keyboard's **`Left Arrow` / `Right Arrow`** keys to glide between questions! On the very last question, `Next` turns into **`Submit Quiz Early`**.

> **Exam Integrity Note:** If your instructor enabled **Tab-Switch Tracking** or **Copy/Paste Restriction**, leaving the quiz tab or attempting to copy question text triggers a toast warning and logs an alert to the host's live dashboard.

---

## 5. What Happens When the Host Pauses the Quiz

If your instructor clicks **Pause Quiz**, your screen immediately blurs and displays a full-screen lock overlay:

![Student full-screen blurred Quiz Paused by Host overlay displaying host clarification message and Frozen timer](./images/23-student-paused-overlay.png)

- **Questions are hidden & inputs are locked:** Nobody can view questions or change answers while paused.
- **Host's clarification note** appears inside the orange box right in the center of your screen.
- **Timer freezes (`Frozen at 09:52`):** You don't lose a single second while waiting.
- The moment your instructor clicks **Resume**, the overlay vanishes automatically and you continue right where you left off!

---

## 6. Submitting Early

Finished before the timer runs out? Click **`Submit Quiz`** in the top bar (or **`Submit Quiz Early`** on the last question) to open the safety confirmation modal:

![Submit Quiz Now confirmation modal displaying 3 Answered, 1 Flagged, 2 Unanswered summary with Keep Reviewing and Confirm & Submit buttons](./images/24-student-submit-early-modal.png)

- Check your **Answered**, **Flagged**, and **Unanswered** counts at a glance so you never submit by mistake with flagged questions left unchecked!
- Click **`Keep Reviewing`** to go back and polish your answers, or **`Confirm & Submit`** to lock in your attempt.
- Once submitted, an emerald **`Submitted · Waiting for host to finalize results`** banner appears and your answers stay locked until the quiz ends.

---

## 7. Instant Final Leaderboard

The instant the timer hits `00:00` or your instructor clicks **End Quiz & Grade**, your screen automatically switches to the **Quiz Completed** summary!

![Student Quiz Completed screen showing trophy banner, rank and score summary, Detailed Analytics button, Back to Dashboard button, and Final Leaderboard table highlighting the current student](./images/25-student-quiz-completed.png)

- See your **Final Rank** (`#2`), **Score**, and the ranked **Final Leaderboard** with your own row highlighted in soft indigo `(You)`.
- Click **`Detailed Analytics`** to open the full Results page (with score charts and your question-by-question **Answer Review** if enabled by your teacher!), or **`Back to Dashboard`** to return to your Student Dashboard.

---

### What's Next?
Let's open that **`Detailed Analytics`** view and see how Quizzer breaks down class performance, question difficulty, response distributions, and right-vs-wrong student review!

👉 **Continue to [Part 5: Results, Deep Item Analysis & Post-Quiz Student Review](./05-results-item-analysis-and-review.md)**
