---
title: "Results, Deep Item Analysis & Post-Quiz Student Review"
slug: "quizzer-results-item-analysis-and-review"
series: "Quizzer Complete User Guide"
part: 5
description: "Explore Quizzer's post-quiz analytics suite — real-time student visibility toggles, score and accuracy charts, integrity alerts, CSV and PDF report exports, Deep Item Analysis, and question-by-question Answer Review."
date: "2026-12-08"
tags: ["quizzer", "analytics", "item-analysis", "grading", "teachers", "students"]
coverImage: "./images/27-results-item-analysis.png"
readingTime: "6 min read"
---

# Results, Deep Item Analysis & Post-Quiz Student Review

Grading a quiz is only half the story — the real learning happens *after* the timer ends, when teachers see which concepts stumped the class and students understand exactly *why* an answer was right or wrong.

**Quizzer's Results & Analytics Suite** brings together live student privacy controls, visual charts, integrity summaries, psychometric **Item Analysis**, one-click CSV/PDF reports, and rich **Answer Review** — all in one clean page.

---

## 1. Overview, Visibility Controls & Ranked Leaderboard

Open **Results** from Teacher Studio, Student Dashboard, or the end-of-quiz screen to view the **Overview & Leaderboard** tab.

![Quiz Results Overview tab showing Print/PDF Report, Export CSV, Student Post-Quiz Visibility Controls card, 4 KPI metric cards, Participant Scores and Question Accuracy charts, Integrity Alerts card, and ranked Leaderboard table with Review buttons](./images/26-results-overview-charts.png)

### Top Export & Report Buttons
- **`← Dashboard`:** Returns directly to your Teacher, Student, or Admin dashboard.
- **`Print / PDF Report`:** Triggers a clean, print-optimized layout (`@media print` hides navbars, buttons, and filter toggles automatically) so you can print physical grade sheets or click **Save as PDF** in your browser!
- **`Export CSV` (purple button):** Downloads a clean spreadsheet (`.csv`) containing every participant's Rank, Name, Email, Score, Correct/Wrong counts, and Integrity Alert count — ready for Excel or Google Sheets.

### Student Post-Quiz Visibility Controls *(Teachers & Admins Only)*
Right under the header sits a live control panel with **four instant checkboxes**. Toggle any checkbox on or off at any time — **changes apply immediately** for students viewing the results page!
1. **`Allow Answer Review`:** Lets students open the **Answer Review** tab to see which questions they got right or wrong. *(Great workflow: keep this OFF while Section B is still taking the exam, then flip it ON once everyone has finished!)*
2. **`Show Correct Answers`:** Controls whether the green correct answer keys are revealed during review.
3. **`Show Explanations`:** Controls whether your worked rich-text/LaTeX Solution Explanations are displayed.
4. **`Show Full Leaderboard`:** Leave checked for a shared class scoreboard, or uncheck to show each student *only* their own personal score & rank.

### Metrics, Charts, Integrity Alerts & Leaderboard
- **4 KPI Cards:** `Participants`, `Highest Score` (out of max points), `Average Score`, and `Max Points`.
- **Visual Charts:** Side-by-side **Participant Scores** and **Question Accuracy (%)** bar charts give an instant pulse check of class performance.
- **Integrity Alerts Banner *(Teachers & Admins)*:** If any students triggered tab-switch or window-blur events while *Track tab switches* was enabled, they are highlighted clearly in an amber summary card (for example, `Liam O'Connor · 2 alerts`) and marked with a `⚠️` badge in the leaderboard table.
- **Ranked Leaderboard Table:** Lists every participant ranked by score with `Correct / Wrong` counts, total points, and — for teachers & admins — a **`Review`** button on every row to inspect that exact student's question-by-question responses!

---

## 2. Deep Item Analysis *(Teachers & Admins)*

Click the **`Item Analysis`** tab to discover which questions worked well and which concepts need re-teaching!

![Deep Item Analysis tab showing 5 questions with Easy/Medium difficulty badges, accuracy percentages, average response times, and Response Distribution progress bars](./images/27-results-item-analysis.png)

### What Every Question Card Reveals
- **Difficulty Index Badge:** Automatically computed from class accuracy (`0.00` to `1.00`):
  - **Green `Easy` (`≥ 0.70`):** Most students mastered this concept (e.g., Question 1 at `0.80` and Question 3 at `1.00`).
  - **Amber `Medium` (`0.40 – 0.69`):** Balanced challenge differentiating student understanding (e.g., Question 2 at `0.40` and Question 4 at `0.60`).
  - **Red `Hard` (`< 0.40`):** Tough question — signals a misconception or tricky wording worth reviewing in your next lecture!
- **Accuracy (`4/5 (80%)`):** Exact number and percentage of students who got the question right.
- **Avg Time (`2.9s`):** Average time students spent answering this question — helps you spot questions that took unexpectedly long.
- **Response Distribution Bars:** Visual horizontal bars showing *exactly* how many students picked each option or typed each numeric/short answer (for instance, seeing that 20% picked a specific wrong distractor on Question 1 immediately tells you what misconception to address!).

---

## 3. Question-by-Question Answer Review *(Students & Teachers)*

Click the **`Answer Review`** tab (or click **`Review`** next to any student's name in the Leaderboard as a Teacher/Admin) to inspect every single question in full rich detail!

![Answer Review tab for Noah Patel showing All/Correct/Incorrect/Unanswered filter pills, green Question 1 card with BST diagram and Solution Explanation, and red Question 2 card with LaTeX equation, syntax-highlighted Python code, and Your Choice vs Correct markers](./images/28-results-answer-review.png)

### Everything Inside Answer Review
- **Quick Filter Pills:** Narrow down long exams with one click:
  - **`All (5)`** — Every question in the quiz.
  - **`Correct (2)`** — Questions you nailed.
  - **`Incorrect (2)`** — Jump straight to your mistakes so you can learn from them fastest!
  - **`Unanswered (1)`** — Questions you left blank.
- **Color-Coded Question Cards:**
  - **Green border + check icon (`+10 / 10 Pts`):** Answered correctly.
  - **Red border + cross icon (`+0 / 10 Pts` or negative marks):** Answered incorrectly.
  - **Slate border + minus icon:** Left unanswered.
- **Clear Side-by-Side Comparison:** Every option highlights **`Your Choice`** alongside **`Correct`**, plus a crisp summary strip showing **`STUDENT ANSWER`** vs **`CORRECT ANSWER`** (works cleanly for MCQ, MSQ, True/False, Numeric, and Short Answer alike!).
- **Worked Solution Explanation Box:** Displays the teacher's full rich explanation (complete with inline math, code, and formatting) right beneath the question.
- **What if the teacher turned review OFF?** Students smoothly see a friendly lock screen (`Answer Review is Currently Disabled`) — and the server refuses to send answer keys in the API response so nothing leaks in browser dev tools either!

---

### What's Next?
You've seen Quizzer as a Teacher and as a Student. Now let's step into the **Admin Command Center** to see how administrators oversee every live room, user, quiz, media file, and audit log across the entire institution without any clutter!

👉 **Continue to [Part 6: Admin Command Center — Full Platform Supervision Without Clutter](./06-admin-command-center.md)**
