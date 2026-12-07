---
title: "Meet Quizzer: Getting Started, User Roles & Account Setup"
slug: "quizzer-getting-started-roles-and-accounts"
series: "Quizzer Complete User Guide"
part: 1
description: "A beginner-friendly tour of Quizzer — how real-time live quizzes work, how Student, Teacher, and Admin roles differ, and how to create, verify, and customize your account."
date: "2026-12-08"
tags: ["quizzer", "edtech", "tutorial", "websockets", "getting-started"]
coverImage: "./images/01-home-landing.png"
readingTime: "5 min read"
---

# Meet Quizzer: Getting Started, User Roles & Account Setup

Running an online quiz shouldn't feel like wrestling with clunky forms or refreshing spreadsheets while students ask *"Did my answer save?"*

**Quizzer** ([quizzer.feignbird.live](https://quizzer.feignbird.live)) is a real-time classroom and competition quiz platform built for instant interaction. Teachers design rich quizzes with math equations, code blocks, diagrams, videos, audio, and PDFs; students join in seconds via a room code or QR scan; answers sync live over WebSockets; and the moment time runs out, everyone gets graded automatically.

In **Part 1** of this 6-part guide, we'll walk through what Quizzer offers, how the three user roles work, and every button involved in signing up, verifying your email, logging in, and setting up your profile.

---

## 1. The Home Page at a Glance

When you first visit Quizzer, you land on a clean welcome page that introduces the core workflow and gets you straight into action.

![Quizzer Landing Page showing hero headline, action buttons, workflow diagram, and 6 feature cards](./images/01-home-landing.png)

### Every Button on the Home Page
- **Top Navigation Bar (always accessible):**
  - **Quizzer Logo (`Q`):** Click anytime to return to the home page.
  - **Join Quiz:** Takes you straight to the Join Live Quiz screen so students can enter a room code immediately.
  - **Sign In:** Opens the login page for returning users.
  - **Get Started:** Opens the account registration page.
- **Hero Action Buttons:**
  - **Create Free Account →** (primary purple button): Starts registration for a new Student, Teacher, or Admin account.
  - **Sign In:** For users who already have an account.
  - **Join Quiz:** Shortcut for students who already have a teacher's channel code.
  - *(Once you are signed in, these hero buttons automatically switch to **Go to Dashboard**, **Create New Quiz** for teachers/admins, and **Join with Code**.)*
- **Feature Cards Below the Fold:** Highlights the six pillars of Quizzer — *Live Synchronized Quizzes*, *Instant QR & Code Joining*, *Role-Based Access*, *Auto-Grading*, *Live Leaderboards & CSV Export*, and *Active Room Moderation*.

---

## 2. Understanding the Three User Roles

Quizzer tailors your dashboard and permissions based on the role you choose during registration:

| Role | What You Can Do | Home Dashboard |
|---|---|---|
| **Student** | Join live quizzes via channel code, QR code, or passcode; answer rich questions in real time; flag questions; submit early; view past scores and post-quiz answer reviews. | `/student/dashboard` |
| **Teacher** | Everything a Student can do, plus access **Teacher Studio**: build rich quizzes, manage drafts & reusable Question Bank, host live WebSocket rooms, pause/resume exams, broadcast announcements, and inspect deep item analysis. | `/teacher/dashboard` |
| **Admin** | Full platform supervisor with a clutter-free **Admin Command Center**: monitor every live room across all teachers, jump into any room as **Co-Host**, manage all accounts/roles, override or restore records, manage all uploaded media, and inspect the audit trail. | `/admin/overview` |

> **Tip — Test Multiple Roles Side-by-Side!**
> Quizzer stores your login session in **`sessionStorage`** (per browser tab) rather than sharing one session across the entire browser. That means you can log in as a **Teacher in Tab 1**, **Student A in Tab 2**, **Student B in Tab 3**, and **Admin in Tab 4** — all inside the same browser window — without logging anyone out!

---

## 3. Creating an Account (Sign Up)

Click **Get Started** or **Create Free Account →** to open the registration form.

![Create an account screen with Full Name, Email, Password, and Role selector buttons](./images/02-register-account.png)

### Step-by-Step Guide
1. **Full Name:** Enter the name you want teachers and classmates to see on live lobbies and leaderboards (for example, `Alex Rivera`).
2. **Email:** Enter a valid email address. This is used for signing in and 6-digit OTP verification.
3. **Password:** Choose a password with at least **6 characters**.
4. **Role Selector (`Student` / `Teacher` / `Admin`):** Click one of the three role buttons. The active role lights up with a purple border.
   - *Registering as an Admin?* Selecting **Admin** reveals an extra **Admin Registration Key** password box. You must enter the server's secret `ADMIN_KEY` so random visitors can never grant themselves admin rights.
5. **Continue to Email Verification:** Click the purple submit button to generate your one-time verification code (OTP).

---

## 4. Verifying Your Email with a 6-Digit OTP

Right after submitting registration, Quizzer sends a 6-digit One-Time Password (OTP) to confirm your email and takes you to the **Verify your email** screen.

![Verify your email screen with Email field, 6-Digit OTP input, and Verify & Sign In button](./images/03-verify-otp.png)

### How Each Element Works
- **Email Field:** Pre-filled automatically from the registration step.
- **6-Digit OTP Field:** Type the 6-digit code sent to your inbox.
  - *Testing / Dev Mode Banner:* When SMTP email delivery is switched off for local testing or open demos, Quizzer displays a helpful yellow banner with the generated OTP and pre-fills it for you so you can test immediately. When SMTP is enabled in production, you receive the code in your email inbox instead.
- **Verify & Sign In:** Confirms your code, creates your verified account, and signs you straight into your role's dashboard!
- **Back to Register:** Made a typo in your email? Click this link to go back and re-enter it.

---

## 5. Signing In & Password Recovery

Returning users can click **Sign In** from anywhere on the site.

![Sign in to Quizzer page with Email, Password, Forgot password link, and Sign In button](./images/04-login.png)

### Controls on the Sign-In Screen
- **Email & Password:** Enter your registered credentials.
- **Forgot password?:** Opens a secure OTP-based password reset flow — enter your email, receive a 6-digit reset OTP, and set a brand-new password without needing an admin to intervene.
- **Sign In:** Authenticates your session and redirects you to your dashboard (or back to the exact quiz room you were trying to join if you clicked a teacher's direct join link!).
- **Register:** Quick link at the bottom if you don't have an account yet.

---

## 6. Customizing Your Profile & Using the Top Navigation Bar

Once logged in, notice the clean top bar at the top of every page:
- **Dashboard:** Jumps straight back to your role's home workspace.
- **Create Quiz** *(Teachers & Admins)*: Opens the rich Quiz Studio immediately.
- **Join Quiz:** Opens the Join Live Quiz screen.
- **Admin** *(Admins only)*: Opens the Admin Command Center.
- **Your Name + Role Badge (e.g., `Prof. Marcus Chen · Teacher`):** Click your name anytime to open **Profile Settings**.
- **Sign Out Icon (far right):** Clears your current tab's session and signs you out safely.

![Profile Settings screen showing Full Name, Profession, Department, Brief Bio, and Save Changes button](./images/05-profile-settings.png)

### What You Can Edit in Profile Settings
- **Full Name:** Updates how your name appears in lobbies, host lists, and scoreboards.
- **Profession / Role Title:** Optional label such as *"Associate Professor"* or *"B.Tech Computer Science"*.
- **Department / Organization:** Optional affiliation like *"Computer Science"* or *"CSE"*.
- **Brief Bio:** A short description about your classes, subjects, or interests.
- **Save Changes:** Saves your profile immediately and shows a confirmation toast.

---

### What's Next?
Ready to build your first interactive quiz with LaTeX math, syntax-highlighted code, diagrams, PDFs, and smart grading rules?

👉 **Continue to [Part 2: Teacher's Complete Guide — Creating Rich Quizzes, Math, Media & Question Bank](./02-teacher-studio-and-rich-quiz-builder.md)**
