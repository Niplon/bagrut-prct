# English Bagrut practice

An online practice for Israeli high school students before the winter English Bagrut on January 20 and 21, 2027. It covers papers A, C, E and G, for 3, 4 and 5 points. A student opens it on a phone or a school computer, reads a text, listens to it, answers exam-style questions and gets feedback on the spot.

The live site is https://niplon.github.io/bagrut-prct/. GitHub Pages publishes it from the `main` branch, so every push to `main` goes live. An older copy on claude.ai is no longer updated.

## Who it is for

Grades 11 and 12, Hebrew speakers. Many have dyslexia, attention difficulties or trouble with writing. That is why it shows one question at a time, keeps the text open beside the question, reads everything aloud, and gives instructions in Hebrew (English by default in paper G).

## What is in it

Four full practices for each paper, 100 points each, with the times and points of the Ministry's winter 2026 papers. Practice 3 follows the kinds of topics and questions in the 2025 papers, and practice 4 those of summer 2024.

| Paper | Points level | Time | Content | Practices |
|---|---|---|---|---|
| A (16381) | 3 | 75 min | Two texts of about 200 words, 14–15 questions | `a1` to `a4` |
| C (16382) | 3, 4 | 90 min | One text of about 315 words (70) and an opinion essay of 70–90 words (30) | `c1` to `c4` |
| E (16471) | 4, 5 | 75 min | One text of about 400 words (70) and five vocabulary matching questions (30) | `e1` to `e4` |
| G (16582) | 5 | 105 min | One text of about 480 words (60) and an opinion essay of 120–140 words (40) | `g1` to `g4` |

All texts and questions are original. They follow the format of the real papers and don't copy them. The real papers from 2024, 2025 and 2026 are linked on the first screen.

**Practice mode:** check after every question. A wrong choice gets a reason (not in the paragraph, different from the text, a word trap, another paragraph) and a second try for half the points. One Help button gives one hint at a time: in A and C a Hebrew translation of the question, then the paragraph, then the sentence.

**Test mode:** a clock that can be hidden, optional 25% extra time, no hints, checking at the end.

**Keeping attention:** one main button that is always in the same place (Check, then Next), feedback right above it, a progress bar in place of the row of numbers, only the question's paragraph in full color, a stop after every four questions, the essay one part at a time, and one "Continue" or "Start here" button on the first screen. There are no points, streaks or animations on purpose. No student with ADHD has tried it yet.

**Open answers:** the computer looks for key words and accepts small spelling mistakes. When it isn't sure, it shows a good answer and the student decides.

**Writing:** a five-part frame, a word counter with the Ministry's length deductions, linking words, ideas and a sample answer. Paper C also offers the 19 topics from the Ministry's 2027 list. The essay is not graded.

**Privacy:** no names, no accounts, no server. Answers stay in the browser (`localStorage`). A student can copy the results and send them to the teacher.

## Run it

It is a static site with no build tools.

```
npm install
npm start        # opens site/ on a local address
npm test         # goes through all 16 practices in both modes
```

It can be hosted anywhere that serves static files. Add `#a1`, `#g2` and so on to the address to open one practice directly, for example https://niplon.github.io/bagrut-prct/#a1.

## How it is built

```
content/content.py    every text, question, answer key, hint, word list and essay. Edit here.
content/check.py      points add up to 100, the evidence is in the right paragraph, sample answers pass
content/build.py      content.py -> site/data.js and content/script.json
content/record.py     records the read-aloud files that are new or changed
content/times.json    when each sentence starts in a recording, for the moving highlight
content/recorded.json what has been recorded, so only changes are recorded again
index.html            sends visitors from the top address to site/, for GitHub Pages
site/index.html       the page and its CSS
site/app.js           all the behavior and the Hebrew and English interface text
site/data.js          made by build.py. Don't edit it by hand.
site/audio/           270 MP3 files
test/run.js           the test
```

To change a text or a question: edit `content/content.py`, run `python content/check.py`, `python content/build.py`, `python content/record.py`, then `npm test`. Recording needs Kokoro and ffmpeg; the top of `record.py` says how to set them up.

## Not done yet

- It has not been tried on a real phone. The layout was checked in desktop Chrome at 320, 360, 390 and 1280 px wide. Check on an iPhone and an Android phone that the keyboard doesn't cover the answer box, and that the sound plays.
- `npm test` checks the logic, not the layout. After a design change, look at the page at phone size.
- Nobody has listened to the recordings for quality. All 270 files load.
- No teacher has checked practices 3 and 4 yet.
- The Ministry says exam dates can still change. Check its exams page again a few days before the exam: https://exams.education.gov.il/
- The real E and G papers have line numbers beside the text. Here the questions point to paragraphs only.
- The teacher can't see results unless a student sends them.

## Sources for the format

- The Ministry's exam archive: https://pop.education.gov.il/tchumey_daat/english/chativa-elyona/bagrut-exam/bagrut-archives/
- The Ministry's 2027 focus page, with the paper C topics: https://meyda.education.gov.il/files/portal_talmidim/mikud/2027/english.pdf
- The day and start time of each paper (January 20: A 12:00, E 14:00; January 21: C 12:00, G 14:00) come from the Ministry's final winter 2027 table, updated December 15, 2026 and checked January 1, 2027: https://meyda.education.gov.il/files/Exams/LuachWinExams2027HOURS.xlsx
- Essay length deductions: https://meyda.education.gov.il/files/Pop/0files/english/Chativa-Elyona/GeneralGuidelineswithclarifications25.pdf
- The vocabulary in paper E comes from Band III Core I, lists A and B (`e1`, `e2`), and from the vocabulary parts of the real 2024 and 2025 papers (`e3`, `e4`). The definitions are ours.
