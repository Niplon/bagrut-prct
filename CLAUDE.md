# Notes for Claude Code

Read README.md first: it says what this is, who it is for and what is not done yet.

## Commands
- `npm test` (all) or `node test/run.js a1,g2` (some). Run it after every change to site/ or content/.
- `python content/check.py`, then `python content/build.py` after editing content/content.py. Never edit site/data.js by hand.
- `python content/record.py --list` shows which recordings are out of date.

## Rules for the content
- Texts and questions are original. Don't copy a passage from a real Bagrut paper; link to it.
- Say on the page that this is practice, not an official paper.
- One right option in each multiple-choice question, and exactly two in a "Tick TWO". After writing a question, solve it again from its paragraph alone.
- The evidence (`ev`) must be word for word from the paragraph in `w`, and each wrong option needs a trap code: N not in the paragraph, O different from the text, T a word from the text, P another paragraph.
- `why` is in Hebrew for A, C and E, and in simple English for G.
- Don't state a fact about the Bagrut (dates, points, lengths) without a source.

## Rules for the design
- Blue means CIRCLE (choose), orange means WRITE. These match the teacher's class slides, and so do the 5 steps, step 0 for G and the five-part essay frame.
- One main button per screen, in the foot, always in the same place. Feedback and messages go in the dock right above it. Don't add points, streaks or animations.
- One question at a time, short instructions, 44 px targets, nothing that depends on writing by hand.
- The page itself is left to right. Hebrew goes in elements with `dir="rtl" lang="he"` (`D()` in app.js), and English inside Hebrew in `<bdi>`.
- Interface text lives in `W` in app.js, always as [Hebrew, English].
- Collect no student names or details.

## How app.js works
- Plain JavaScript, no framework. `S` is the saved state (localStorage key `bagrut-practice-v1`). Keep old saves working when you change it.
- The address hash picks the practice. `steps()` lists its screens, `run()` draws the current one, `grade()` scores an answer.
- `foot()` picks the main button, `fwd()` moves on (essay parts, the stop after 4 questions), `hint()` picks the next hint.
- After changing `site/app.js`, raise the number in `app.js?v=` in `site/index.html`, so a browser doesn't mix an old page with a new script.
- `window.claude?.hot` is only there on claude.ai and is optional.
- On claude.ai the page can't use alert, print or file downloads, and it may load scripts only from its own files and a few CDNs.
