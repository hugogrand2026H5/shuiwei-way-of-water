# The Way of Water — Shuiwei Village H5 (v3)

## What this is
A self-guided city culture exploration H5 for Shuiwei Village (水围村). Built as a static site that can be uploaded directly to GitHub Pages.

## Access code
- Gate page: a plain card laid out at the same width as the other pages; no background image.
- Unlock code: `Shui1368` (case-sensitive, 8 characters).
- Entering the correct code reveals the journey; a wrong code shows an error and asks you to try again.

## Pages (31 narrative slides)
- 01 Cover
- 02 Task letter
- 03 How to use
- 04 Navigation 1
- 05 Introduction 1
- 06 Question 1 — explanation / demonstration (static)
- 07 Question 1 — pick the 6 water-related characters (interactive, multi-select)
- 08 Answer 1 (Spirit Bead 1)
- 09 Spirit Bead 1
- 10 Navigation 2
- 11 Introduction 2
- 12 Navigation 3
- 13 Introduction 3
- 14 Question 2 — explanation / demonstration (static)
- 15 Question 2 — single choice (B)
- 16 Answer 2
- 17 Spirit Bead 2 + Easter egg
- 18 Navigation 4
- 19 Introduction 4
- 20 Navigation 5
- 21 Introduction 5
- 22 Question 3 — multiple choice (B, C, E)
- 23 Answer 3 + Bead 3
- 24 Navigation 6
- 25 Introduction 6
- 26 Question 4 — single choice (B)
- 27 Answer 4 + Bead 4
- 28 Ancient book guide
- 29 The ancient book
- 30 Ultimate answer
- 31 Closing (上善若水)

## Answers
- Q1 (character picker): 永 川 江 海 雾 雪
- Q2 (single): B
- Q3 (multiple): B, C, E
- Q4 (single): B

## How to test locally
Do NOT double-click index.html (file:// triggers cross-origin errors). Serve the folder with a static server:

```
cd shuiwei-deploy-v3
python -m http.server 8000
# open http://127.0.0.1:8000
```

Or use VS Code "Live Server" extension → Open with Live Server.

## Deploy to GitHub Pages
1. Push this folder to a GitHub repository (keep lowercase English filenames; do not rename images).
2. Repo Settings → Pages → deploy from branch (root or /docs).
3. GitHub Pages has no backend/database; this H5 stores only unlock state, progress and beads in the browser localStorage.

## Notes
- The four quiz pages keep only the interactive part (question text + tappable options / character grid); the static reference JPGs are no longer shown on the quiz pages. The two standalone explanation / demonstration slides (06, 14) are still kept in the flow.
- A quiz page must have a selection submitted (right or wrong) and confirmed before you can move on; skipping ahead shows the reminder "Please make your selection and click confirm button before continuing."
- `RESET_GATE_ON_LOAD` in `js/app.js` is set to `false` for production: a visitor who enters the code stays unlocked between refreshes. If you need to debug locally and want every reload to reopen the gate page, temporarily set it to `true`.
- Images are still full-resolution JPGs; compress them before public release if load speed matters.
