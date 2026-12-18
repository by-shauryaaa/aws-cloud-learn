# Antigravity Website Build Specification — AWS CLF-C02 Study Portal

Use this document together with:
1. `aws_clf_c02_all_study_blocks.md` (All study blocks `1A–4B` + Final Boss)
2. `aws_clf_c02_450_questions.md` (All 450 practice questions verbatim)

---

## 1. Visual Theme & Aesthetic Direction

* **Tone:** Serious, academic, distraction-free exam prep console modeled after official AWS documentation.
* **Color Palette:**
  * **Primary Dark (Sidebar / Header):** `#232F3E` (AWS Squid Ink)
  * **Secondary Slate:** `#161E2D` (Code blocks / active borders)
  * **Accent (CTAs, Active States, Highlights):** `#FF9900` (AWS Orange) — use sparingly for buttons, active tabs, and progress bars
  * **Page Background:** `#FFFFFF` or `#F8F9FA` (clean reading canvas)
  * **Body Text:** `#1B2430` (high contrast, comfortable for long sessions)
  * **Borders & Table Dividers:** `#D5DBDB`
  * **Success / Error (Quiz):** `#1D8102` (AWS Green) / `#D13212` (AWS Red)
* **Typography:** Clean sans-serif (`Inter` or `system-ui`) for body text + monospace (`JetBrains Mono`) for CLI/service keywords and numbers.
* **No flashy animations:** Instant, crisp transitions only (subtle hover states and smooth accordion opens).

---

## 2. Layout & Navigation Architecture

* **Persistent Left Sidebar (collapsible on mobile):**
  * Top badge: `AWS CLF-C02 Study Portal` + live **Progress Bar** (`X / 12 blocks completed`)
  * Section 1: **Study Blocks** grouped by Domain (`1A, 1B, 1C`, `2A, 2B, 2C`, `3A, 3B, 3C, 3D`, `4A, 4B`, `Final Boss`) with completion checkboxes saved in `localStorage`.
  * Section 2: **Question Bank (450 Qs)** — quick link to Quiz Mode & Full Searchable Bank.
  * Section 3: **Cheat Sheet** — Confusing Pairs, Numbers to Memorize, and Answer-Key Corrections table.
* **Top Bar:** Global search input (searches both study notes AND all 450 questions instantly) + Dark/Light reading mode toggle.
* **Main Content Canvas:** Max-width `900px` centered for comfortable academic reading with sticky table-of-contents anchors for the active block.

---

## 3. Core Interactive Features

1. **Study Block Viewer (from `aws_clf_c02_all_study_blocks.md`):**
   * Render all **Markdown tables** with clean alternating row shading, crisp borders, and bold clue-word tags.
   * Render all **Mermaid flowcharts** cleanly (`Deployment Models`, `AWS Region/AZ/Edge`, `CAF Phases`, `Shared Responsibility Model`).
   * Styled callout boxes for **Traps** (amber left border) and **Golden Rules / Notes** (blue-slate left border).
   * **"Mark Block Complete"** button at the bottom of each block (persisted in `localStorage`).
2. **Interactive Quiz Mode (from `aws_clf_c02_450_questions.md`):**
   * Filter by **Question Range** (`1–100`, `101–250`, `251–350`, `351–400`, `401–450`, or `All 450`).
   * Toggle **"Randomize Order"** and **"Study Mode (instant answer check)"** vs. **"Exam Mode (grade at end)"**.
   * Properly handle both **Single Choice** and **(Choose two.)** multi-select questions.
   * Automatically surface the corrected answer note for **`Q29`, `Q126`, `Q170`, `Q202`, and `Q249`**.
   * **"Bookmark for Review"** button on each question (saved in `localStorage`).
3. **Confusing Pairs & Flashcard Quick-Drill:**
   * A clean two-column comparison table from the Final Boss section with a **"Hide Right Column"** self-test toggle.

---

## 4. Copy-Paste Prompt for Antigravity

> Build a serious, academic, AWS-documentation-themed single-page study portal website using the two attached Markdown files: `aws_clf_c02_all_study_blocks.md` (all study material, tables, Mermaid diagrams, traps, and notes) and `aws_clf_c02_450_questions.md` (all 450 practice questions verbatim). Follow the design system in `antigravity_website_prompt_and_spec.md`: AWS Squid Ink `#232F3E` sidebar, crisp white reading canvas `#FFFFFF`, subtle `#FF9900` AWS Orange accents, zero flashy animations, rendered Mermaid flowcharts, styled comparison tables, global search across notes and questions, a persistent `localStorage` block completion tracker, and an interactive quiz runner supporting both single-choice and "Choose two" questions with range filters and bookmarks. Ensure all raw PDF answer-key corrections (`Q29`, `Q126`, `Q170`, `Q202`, `Q249`) are highlighted clearly inside the quiz and cheat sheet.