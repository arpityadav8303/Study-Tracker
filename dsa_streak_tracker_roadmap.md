# DSA Streak Tracker — Build Roadmap

**Goal:** Personal tool to track daily DSA practice for 60 days (2 months) without missing a day. "Don't break the chain" style streak grid.

**Owner:** Arpit — SDE-1 job prep, DSA consistency tracker
**Timeline for this project itself:** should take 1–2 evenings max, it's a small tool

---

## 1. Core Concept (don't lose this while building)

- 60 boxes = 60 days.
- Click / mark a box "done" when you finish DSA practice that day.
- Show current streak (consecutive days done) prominently — this is the main motivator.
- Show overall progress (e.g. 14/60) as secondary motivator.
- If a day is missed, streak resets to 0 — this is the whole psychological trick (don't break the chain). Don't soften this.

Keep it brutally simple. No login, no backend needed for personal use.

---

## 2. Tech Stack Decision

Pick ONE based on where you'll use it:

| Option | When to use | Storage |
|---|---|---|
| **Single HTML file (vanilla JS)** | Simplest, works offline, open in any browser, easiest to hand off to another AI | `localStorage` |
| **React app (Vite)** | If you want to practice React / reuse in your portfolio | `localStorage` |
| **Plug into CodePerf backend** | If you want a resume-worthy microservice | Postgres/MySQL table |

**Recommendation:** Start with plain HTML + JS + localStorage. Zero setup, zero dependencies, done in one sitting. Upgrade to React later only if you're bored and want practice — but don't let that block Day 1 of your DSA streak.

---

## 3. Data Model

Minimal state, stored as JSON in localStorage:

```json
{
  "startDate": "2026-07-06",
  "totalDays": 60,
  "completedDates": ["2026-07-06", "2026-07-07", "2026-07-09"],
  "currentStreak": 0,
  "longestStreak": 0
}
```

Rules:
- `completedDates`: array of ISO date strings, one entry per day marked done.
- `currentStreak`: computed each load — count consecutive days ending today/yesterday present in `completedDates`.
- `longestStreak`: max streak ever achieved, update whenever currentStreak exceeds it.
- Day index for the grid = `(today - startDate) in days`. Box N is "future" (locked/greyed) if N > today's index.

---

## 4. Feature List (in priority order)

### Must have (v1 — build this first, ship same day)
1. 60-box grid, one box per day from start date.
2. Click today's box to mark done (only today's box should be clickable — no marking past/future days, keeps it honest).
3. Current streak counter, large and visible at top.
4. Boxes color-coded: done (green/filled), missed/past-undone (red or grey), today (highlighted border), future (locked/faded).
5. Persist via localStorage so refresh doesn't lose data.

### Nice to have (v2 — only after v1 works and streak has started)
6. Longest streak record shown alongside current streak.
7. Progress bar/text: "14 / 60 days".
8. Motivational text that changes based on streak length (e.g. 0 = "Start today", 7 = "One week strong", 30 = "Halfway there").
9. Small note/tag per day (what problems you solved) — optional textarea per box on click.
10. Export/import JSON (backup your streak data manually since it's just localStorage).

### Skip for now (don't overbuild)
- No user accounts, no backend, no notifications/reminders (use your phone for that), no charts/analytics — this is a streak tracker, not a dashboard.

---

## 5. Step-by-Step Build Order

1. **Static skeleton** — HTML page with a 60-box grid rendered via JS loop (10 columns × 6 rows works well visually).
2. **Date logic** — function to compute day index from `startDate`, function to check if a given date is in `completedDates`.
3. **Render logic** — color each box based on: done / missed / today / future.
4. **Click handler** — only today's box responds to click; toggles it in/out of `completedDates`; re-renders grid.
5. **Streak calculation** — function that walks backward from today through `completedDates` counting consecutive hits; stop at first gap.
6. **localStorage wiring** — load state on page load, save state on every change.
7. **Streak + progress display** — put current streak number big at the top, progress text below grid.
8. **Styling pass** — make it look satisfying (this matters for motivation — a good-looking streak grid feels better to maintain). GitHub contribution graph is a good visual reference.
9. **(Optional v2 features)** — add only after v1 is working and you've used it for a few real days.

---

## 6. Visual Reference

Mimic the feel of GitHub's contribution graph: small square boxes, green intensity for done, grey for empty/missed, in a grid. Clean, minimal, no clutter — the grid itself should feel satisfying to look at as it fills up.

---

## 7. Prompt to hand to another AI (if you run out of tokens here)

> "Build me a single-file HTML/CSS/JS app: a 60-day streak tracker grid like GitHub's contribution graph. Data model: `{startDate, totalDays, completedDates[], currentStreak, longestStreak}` stored in localStorage. Only today's box is clickable to toggle done/undone. Show current streak count prominently at top, progress as X/60 below. Color: done=green, missed past day=grey, today=highlighted border, future=faded/locked. Compute streak by counting consecutive days backward from today in completedDates. Keep it single file, no frameworks, no backend."

This single prompt + this roadmap file should be enough for any AI to rebuild it from scratch.

---

## 8. After It's Built

- Bookmark the HTML file locally (or host it free on GitHub Pages if you want it accessible from phone/laptop both).
- Use it starting Day 1 of your DSA streak — mark honestly, don't cheat past days.
- Don't add more features mid-streak. Let the tool stay boring and the DSA stay the focus.
