{
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI'], rom = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = p => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const PLAY = svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'), STOP = svg('<path d="M7 6h10v12H7z" fill="currentColor"/>'), BACK = svg('<path d="M15 5l-7 7 7 7"/>');

/* Words of the interface: Hebrew first, English second. The exam text and the questions stay in English. */
const W = {
  sub: ['תרגול לבחינות הבגרות באנגלית: קוראים, מקשיבים, עונים ובודקים מיד.', 'Read, listen, answer and check yourself, in the format of the real papers.'],
  all: ['הכול', 'All'], pts: ['יחידות', 'points'],
  A: ['שני טקסטים קצרים', 'Two short texts'], C: ['טקסט וכתיבת דעה', 'One text and an opinion essay'], E: ['טקסט ואוצר מילים', 'One text and vocabulary'], G: ['טקסט ארוך וכתיבת דעה', 'One long text and an opinion essay'],
  prac: ['תרגול', 'Practice'], begin: ['התחלה', 'Start'], finished: ['הסתיים', 'Done'],
  stepsT: ['5 צעדים בכל שאלה', '5 steps for every question'],
  s1: ['Circle WHERE', 'מקיפים את הפסקה שכתובה בשאלה', 'Find the paragraph the question names'], s2: ['Underline the key word', 'מסמנים מילת מפתח בשאלה', 'Mark the key word in the question'], s3: ['Go and find', 'הולכים לפסקה ומוצאים את המשפט', 'Go to the paragraph and find the sentence'], s4: ['Answer', 'כחול: אומרים קודם את הרעיון. כתום: ממשיכים את ההתחלה', 'Blue: say the idea first. Orange: continue the beginning'], s5: ['Check', 'קוראים שוב: זה עונה על השאלה?', 'Read again: does it answer the question?'],
  kindsT: ['שני סוגי שאלות', 'Two kinds of questions'],
  kc: [['לא כתוב בפסקה? התשובה לא נכונה.', 'הפוך ממה שכתוב? התשובה לא נכונה.', 'יש מילה מהטקסט? זהירות, זו יכולה להיות מלכודת.'], ['Not written in the paragraph? It is wrong.', 'The opposite of the text? It is wrong.', 'A word from the text? Be careful, it can be a trap.']],
  kw: [['ההתחלה קובעת את צורת הפועל.', 'מותר להעתיק מהטקסט ולשנות מה שצריך.', 'קוראים בקול את כל המשפט בסוף.'], ['The beginning decides the form of the verb.', 'Copy from the text and change what you need to.', 'Read the whole sentence aloud at the end.']],
  realT: ['הבחינות האמיתיות, 2024 עד 2026', 'The real papers, 2024 to 2026'], win: ['חורף #', 'Winter #'], sum: ['קיץ #', 'Summer #'], old: ['בשאלון A של קיץ 2024 יש גם חלק של הקשבה.', 'Paper A from summer 2024 also has a listening part.'],
  arch: ['כל הבחינות, התשובות וקובצי השמע באתר משרד החינוך', 'All papers, answers and listening files on the Ministry of Education site'], bands: ['רשימות המילים לשאלון E', 'Word lists for paper E'],
  fine: ['זה תרגול במבנה של הבחינה, ולא שאלון רשמי. הטקסטים והשאלות נכתבו במיוחד, והאנשים בהם בדויים. התשובות נשמרות רק במכשיר הזה.', 'This is practice in the format of the exam, not an official paper. The texts and questions were written for it, and the people in them are invented. Your answers stay on this device only.'],
  time: ['זמן', 'Time'], min: ['דקות', 'minutes'], day: ['תאריך', 'Date'], dict: ['מילון', 'Dictionary'], dy: ['מותר מילון מאושר אחד', 'One approved dictionary'], dn: ['אין מילון, יש GLOSSARY', 'None, only the glossary'],
  read: ['הבנת הנקרא', 'Reading'], voc: ['אוצר מילים', 'Vocabulary'], wri: ['כתיבה', 'Writing'], p: ['נקודות', 'points'],
  mp: ['תרגול', 'Practice'], mp2: ['בדיקה אחרי כל שאלה, עם רמזים והקראה', 'Check after every question, with hints and audio'], mt: ['מבחן', 'Test'], mt2: ['שעון, בלי רמזים. הבדיקה בסוף', 'A clock and no hints. Checking at the end'],
  extra: ['תוספת זמן של 25%', '25% extra time'], cont: ['להמשיך מאיפה שעצרתי', 'Continue where I stopped'], again: ['להתחיל מחדש', 'Start again'], home: ['לכל השאלונים', 'All papers'], res: ['לתוצאות', 'See results'],
  r1: ['קודם קוראים את הטקסט', 'First, read the text'], r2: ['לוחצים על מספר הפסקה כדי לשמוע אותה.', 'Press a paragraph number to hear it.'], r3: ['מילה עם קו נקודות: לוחצים עליה ורואים תרגום.', 'Press a word with a dotted line to see it in Hebrew.'], r4: ['אחרי הקריאה עוברים לשאלות. הטקסט נשאר פתוח.', 'Then go to the questions. The text stays open.'], r5: ['צעד 0: כותבים 3 מילים ליד כל פסקה. על מה היא?', 'Step 0: write 3 words for every paragraph. What is it about?'], map: ['3 מילים על הפסקה', '3 words about it'],
  slow: ['קצב איטי', 'Slow'], norm: ['קצב רגיל', 'Normal speed'], listen: ['להקשיב לשאלה', 'Listen'],
  help: ['עזרה', 'Help'], skip: ['דילוג', 'Skip'], htr: ['הנה תרגום השאלה.', 'Here is the question in Hebrew.'], hwhere: ['התשובה בפסקה #. אפשר גם להקשיב לה.', 'The answer is in paragraph #. You can listen to it too.'], hshow: ['המשפט מסומן בצהוב.', 'The sentence is marked in yellow.'],
  qof: ['שאלה # מתוך ~', 'Question # of ~'], txt: ['קריאת הטקסט', 'Read the text'], listq: ['כל השאלות', 'All questions'], full: ['כל הטקסט', 'Full text'], foc: ['רק הפסקה', 'Focus'], toq: ['לשאלות', 'To the questions'],
  rest: ['עצירה קצרה', 'Quick stop'], rest2: ['סיימת # מתוך ~ שאלות. הכול שמור.', 'You have finished # of ~ questions. Everything is saved.'], rest3: ['אפשר להמשיך עכשיו, או לחזור אחר כך לאותו מקום.', 'Go on now, or come back later to the same place.'], on: ['להמשיך', 'Continue'], brk: ['הפסקה', 'Take a break'],
  partn: ['חלק # מתוך ~', 'Part # of ~'], whelp: ['עזרה לכתיבה', 'Writing help'], wopt: ['אפשרויות', 'Options'], here: ['להתחיל כאן', 'Start here'], lvq: ['כמה יחידות?', 'How many points?'], clock: ['שעון', 'Clock'], clockh: ['להציג או להסתיר את השעון', 'Show or hide the clock'],
  check: ['בדיקה', 'Check'], giveup: ['להראות תשובה', 'Show the answer'],
  icirc: ['הקיפו את התשובה הנכונה.', 'Circle the number of the correct answer.'], itwo: ['סמנו שתי תשובות.', 'Mark two answers.'], iopen: ['השלימו לפי הטקסט. מותר להעתיק מהטקסט.', 'Answer from the text. You may copy words.'], iopen0: ['ענו לפי הטקסט. מותר להעתיק מהטקסט.', 'Answer from the text. You may copy words.'], iopen2: ['כתבו שתי תשובות לפי הטקסט.', 'Write two answers from the text.'], imat: ['לכל הגדרה בוחרים את מספר המילה המתאימה. שלוש מילים נשארות בחוץ.', 'Choose the number of the word for every definition. Three words stay out.'],
  yes: ['נכון!', 'Correct!'], no: ['עוד לא. נסו שוב.', 'Not yet. Try again.'], no2: ['לא נכון הפעם', 'Not this time'], half: ['נכון בניסיון השני: חצי מהנקודות', 'Correct on the second try: half the points'], part: ['חלק מהתשובה נכון', 'Part of it is correct'],
  N: ['התשובה שבחרת לא כתובה בפסקה.', 'The answer you chose is not written in the paragraph.'], O: ['התשובה שבחרת הפוכה או שונה ממה שכתוב.', 'The answer you chose is different from what the text says.'], T: ['מלכודת: יש בתשובה מילה מהטקסט, אבל הרעיון לא נכון.', 'A trap: it uses a word from the text, but the idea is wrong.'], P: ['זה כתוב בפסקה אחרת, לא בפסקה של השאלה.', 'This is in another paragraph, not in the one the question names.'],
  idea: ['הרעיון נכון!', 'You have the idea!'], cmp: ['השוו לתשובה הזו', 'Compare with this answer'], self: ['כתבתי את אותו רעיון?', 'Did I write the same idea?'], y: ['כן', 'Yes'], h: ['חלק', 'Partly'], n: ['לא', 'No'],
  ans: ['תשובה', 'Answer'], auto: ['המחשב בודק רק מילות מפתח. בבחינה המורה מחליט.', 'The computer checks key words only. In the exam a teacher decides.'], write1: ['כתבו משהו, ואז בדקו.', 'Write something first, then check.'], pick1: ['בחרו תשובה, ואז בדקו.', 'Choose an answer first, then check.'], pick2: ['צריך לסמן שתי תשובות.', 'Mark two answers.'],
  prev: ['הקודם', 'Back'], next: ['הבא', 'Next'],
  wt: ['כתיבה', 'Writing'], other: ['נושא אחר מהרשימה של 2027 (שאלון C)', 'Another topic from the 2027 list (paper C)'], this: ['הנושא של התרגול הזה', 'The topic of this practice'], five: ['חלק אחר חלק', 'Part by part'], one: ['דף אחד', 'One page'],
  p1: ['פתיחה: הדעה שלי', 'Opening: my opinion'], p2: ['סיבה 1 + דוגמה', 'Reason 1 + example'], p3: ['סיבה 2 + דוגמה', 'Reason 2 + example'], p4: ['הצד השני', 'The other side'], p5: ['סיכום', 'Conclusion'],
  words: ['מילים', 'words'], more: ['עוד # מילים ליעד', '# more words to reach the target'], good: ['אורך טוב', 'Good length'], long: ['ארוך מהיעד. אפשר לקצר.', 'Longer than the target. You can cut some.'], ded: ['באורך הזה יורדות # נקודות (הנחיות משרד החינוך, 2025).', 'At this length you lose # points (Ministry guidelines, 2025).'], zero: ['פחות מ־# מילים מקבל 0.', 'Under # words gets 0.'],
  link: ['מילות קישור שהשתמשתי בהן', 'Linking words I used'], tips: ['כדאי לבדוק', 'Worth checking'], t1: ['המילה I תמיד באות גדולה.', 'The word I is always a capital letter.'], t2: ['כל משפט מתחיל באות גדולה.', 'Every sentence starts with a capital letter.'], t3: ['יש משפט ארוך מאוד. אפשר לחלק אותו לשניים?', 'One sentence is very long. Can you split it?'], t4: ['חסר סימן פיסוק בסוף.', 'The last sentence has no full stop.'],
  ideas: ['רעיונות', 'Ideas'], for: ['בעד', 'For'], against: ['נגד', 'Against'], model: ['תשובה לדוגמה', 'Sample answer'], copy: ['העתקה, לשליחה למורה', 'Copy, to send to my teacher'], copied: ['הועתק. אפשר להדביק בהודעה.', 'Copied. Paste it in a message.'], nocopy: ['ההעתקה נחסמה. סמנו את הטקסט והעתיקו:', 'Copying was blocked. Select this text and copy it:'], pt: ['נקודות לחלק הזה', 'points for this part'],
  fin: ['לסיים ולבדוק', 'Finish and check'], left: ['שאלות בלי תשובה: #', 'Questions with no answer: #'], end: ['סיום המבחן', 'End of the test'], score: ['התוצאות שלי', 'My results'], wait: ['# תשובות מחכות לבדיקה עצמית: לחצו עליהן והשוו.', '# answers are waiting for you to compare them. Press them.'], trap: ['שימו לב', 'Notice'], trapN: ['בחרת # פעמים תשובה שלא כתובה בפסקה. חפשו את המשפט לפני שבוחרים.', 'You chose an answer that is not in the paragraph # times. Find the sentence before you choose.'], trapO: ['בחרת # פעמים תשובה ששונה ממה שכתוב. קראו את המשפט עד הסוף.', 'You chose an answer that is different from the text # times. Read the sentence to the end.'], trapT: ['בחרת # פעמים מלכודת של מילה מהטקסט. חפשו רעיון, לא מילה.', 'You chose a word trap # times. Look for the idea, not the word.'], trapP: ['בחרת # פעמים תשובה מפסקה אחרת. בדקו קודם את מספר הפסקה.', 'You chose an answer from another paragraph # times. Check the paragraph number first.'],
  wnote: ['את הכתיבה בודק המורה.', 'Your teacher checks the writing.'], qs: ['השאלות', 'Questions'], up: ['הזמן נגמר. אפשר להמשיך ולסיים.', 'Time is up. You can still finish.'], noau: ['ההקלטה לא נטענה. נסו שוב.', 'The recording did not load. Try again.'],
};
const PAPER = {
  A: { min: 75, lv: [3], day: 'Wed, Jan 20, 12:00', parts: [['read', 100]] }, C: { min: 90, lv: [3, 4], day: 'Thu, Jan 21, 12:00', parts: [['read', 70], ['wri', 30]] },
  E: { min: 75, lv: [4, 5], day: 'Wed, Jan 20, 14:00', parts: [['read', 70], ['voc', 30]] }, G: { min: 105, lv: [5], day: 'Thu, Jan 21, 14:00', parts: [['read', 60], ['wri', 40]] } };
const MOE = 'https://meyda.education.gov.il/', OLD = MOE + 'sheeloney_bagrut/pitronot_bagrut/';
const REAL = { A: ['2026/1/016381-7-HEB-1300-1415', '2026/6/016381-7-HEB-1330-1500', '2025/1/016381-7-HEB-1300-1415', '2025/6/016381-7-HEB-1300-1415', '2024/1/016381-7-HEB-1330-1500', '2024/6/016381-7-HEB-1330-1500'], C: ['2026/1/016382-8-HEB-1200-1330', '2026/6/016382-7-HEB-1130-1315', '2025/1/016382-7-HEB-1200-1330', '2025/6/016382-7-HEB-1200-1330', '2024/1/016382-7-HEB-1130-1315', '2024/6/016382-7-HEB-1200-1345'], E: ['2026/1/016471-7-HEB-1100-1215', '2026/6/016471-7-HEB-1100-1230', '2025/1/016471-7-HEB-1100-1215', '2025/6/016471-7-HEB-1100-1215', '2024/1/016471-7-HEB-1100-1230', '2024/6/016471-7-HEB-1100-1230'], G: ['2026/1/016582-7-HEB-1400-1545', '2026/6/016582-8-HEB-1400-1600', '2025/1/016582-7-HEB-1400-1545', '2025/6/016582-7-HEB-1430-1615', '2024/1/016582-7-HEB-1400-1600', '2024/6/016582-7-HEB-1430-1630'] };
const FRAME = ['In my opinion, …', 'First of all, … For example, …', 'In addition, … For example, …', 'However, some people say that … This is true, but …', 'In conclusion, …'];
const LINKS = ['In my opinion', 'First of all', 'For example', 'In addition', 'However', 'because', 'In conclusion'];
const LEN = { C: [[25, 30], [30, 15], [40, 10], [50, 6], [60, 3], [70, 1]], G: [[50, 40], [60, 20], [70, 18], [80, 16], [90, 12], [100, 8], [110, 4], [120, 2]] };

/* State: saved in this browser only. */
const KEY = 'bagrut-practice-v1';
let S = { lang: null, size: 1, rate: 1, level: 0, sets: {} }, view = null, big = false, rest = false, list = false, jump = false, checked = 0; // the last five are not saved
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } window.claude?.hot?.snapshot?.(() => S); };
const load = d => { try { const t = JSON.parse(localStorage.getItem(KEY)); if (t?.sets) S = { ...S, ...t }; } catch { } if (d?.sets) S = { ...S, ...d }; };

const set = id => SETS.find(s => s.id === id), cur = () => set(view), st = () => S.sets[view];
const li = () => { const l = S.lang || (view && cur().paper === 'G' ? 'en' : 'he'); return l === 'he' ? 0 : 1; };
const T = (k, n) => { const v = W[k][li()]; return n === undefined ? v : v.replace('#', n); };
const T2 = (k, n, m) => T(k, n).replace('~', m);
const D = () => li() ? '' : ' dir="rtl" lang="he"';
const wrapEn = t => esc(t).replace(/[A-Za-z][A-Za-z0-9 '’.,=+:-]*[A-Za-z0-9]|[A-Za-z]/g, m => `<bdi>${m}</bdi>`);
const both = t => /[א-ת]/.test(t) ? `<p dir="rtl" lang="he">${wrapEn(t)}</p>` : `<p>${esc(t)}</p>`;

const steps = s => {
  if (s._st) return s._st; const a = []; let n = 0;
  s.parts.forEach((pt, pi) => { a.push({ k: 'read', pi }); pt.qs.forEach(q => a.push({ k: 'q', pi, q, n: ++n })); });
  (s.vocab || []).forEach(q => a.push({ k: 'v', q, n: ++n }));
  if (s.writing) a.push({ k: 'w' }); a.push({ k: 'end' });
  Object.defineProperty(s, '_st', { value: a }); return a;
};
const asks = s => steps(s).filter(x => x.n);
const rec = n => st().q[n] ||= { v: null, tr: [] };
const has = r => r && (Array.isArray(r.v) ? r.v.some(x => x !== null && x !== '') : r.v !== null && r.v !== undefined);
const fin = (s, x) => x && (x.done || (asks(s).every(k => x.q[k.n]?.done) && (!s.writing || !!x.w && (x.w.free || (x.w.parts || []).some(Boolean)))));
const hint = (q, r) => q.he && !r.he ? 'tr' : q.w && !r.w && !r.show ? 'where' : q.w && !r.show ? 'show' : q.t.startsWith('open') ? 'giveup' : '';
const exam = () => st().mode === 'exam' && !st().done;

/* Checking */
const near = (a, b) => { // small spelling mistakes in longer words are accepted
  if (a === b) return true; const m = b.length < 5 ? 0 : b.length < 8 ? 1 : 2; if (!m || Math.abs(a.length - b.length) > m || a[0] !== b[0]) return false;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; }
  return p[b.length] <= m;
};
const fits = (t, alts) => { const w = (t || '').toLowerCase().replace(/[’']/g, "'").match(/[a-z0-9']+/g) || []; return alts.some(al => al.every(g => g[0].split('|').some(k => w.some(x => near(x, k))))); };
const grade = (q, r, final) => {
  const v = r.v;
  if (q.t === 'mc') {
    if (v === q.a[0]) { r.st = r.tr.length ? 'half' : 'ok'; r.pts = r.tr.length ? q.p / 2 : q.p; r.done = true; return; }
    if (v !== null) r.tr.push(v);
    if (final || r.tr.length > 1) { r.st = 'no'; r.pts = 0; r.done = true; } else r.st = 'try';
  } else if (q.t === 'two') { const h = (v || []).filter(x => q.a.includes(x)).length; r.tr = (v || []).filter(x => !q.a.includes(x)); r.pts = q.p * h / 2; r.st = ['no', 'half', 'ok'][h]; r.done = true;
  } else if (q.t === 'match') { const h = q.defs.filter((d, i) => v?.[i] === d[1]).length; r.pts = h * 2; r.st = h === 3 ? 'ok' : h ? 'half' : 'no'; r.done = true;
  } else if (q.t === 'open') { r.done = true; const x = v?.[0]; r.auto = fits(x, q.ok); r.st = r.auto ? 'ok' : has(r) ? 'self' : 'no'; r.pts = r.auto ? q.p : 0;
  } else { r.done = true; const [a, b] = v || []; r.auto = (fits(a, q.ok[0]) && fits(b, q.ok[1])) || (fits(b, q.ok[0]) && fits(a, q.ok[1])); r.st = r.auto ? 'ok' : has(r) ? 'self' : 'no'; r.pts = r.auto ? q.p : 0; }
};

/* Sound */
const au = $('#au'); let playing = null;
const stop = () => { au.pause(); playing = null; $$('.s.say').forEach(e => e.classList.remove('say')); $$('[data-au]').forEach(b => { b.classList.remove('on'); const i = $('.ic', b); if (i) i.innerHTML = PLAY; }); };
const play = id => {
  const was = playing; stop(); if (was === id) return;
  playing = id; au.src = `audio/${id}.mp3`; au.playbackRate = S.rate; $$(`[data-au="${id}"] .ic`).forEach(i => i.innerHTML = STOP);
  au.play().then(() => { au.playbackRate = S.rate; }).catch(() => { if (playing === id) { stop(); note(T('noau')); } });
};
au.ontimeupdate = () => { const t = TIMES[playing]; if (!t) return; let i = -1; while (i + 1 < t.length && t[i + 1] <= au.currentTime + .05) i++; $$('.s.say').forEach(e => e.classList.remove('say')); if (i >= 0) $(`[data-p="${playing}"] [data-s="${i}"]`)?.classList.add('say'); };
au.onended = stop;
const note = t => { const e = $('#note'); if (e) e.textContent = t; };

/* First screen */
const hero = ps => { // one clear thing to do: go on, or start the next practice of this level
  const btn = (s, k, more) => `<button class="hero" data-${k === 'on' ? 'resume' : 'go'}="${s.id}"${D()}><b>${esc(T(k))}</b><span><bdi dir="ltr">Paper ${s.paper} · Practice ${s.n}${more}</bdi></span></button>`;
  const open = SETS.filter(s => S.sets[s.id] && !fin(s, S.sets[s.id])).sort((a, b) => (S.sets[b.id].t || S.sets[b.id].at) - (S.sets[a.id].t || S.sets[a.id].at))[0];
  if (open) return btn(open, 'on', ` · ${asks(open).filter(k => has(S.sets[open.id].q[k.n])).length}/${asks(open).length}`);
  if (!S.level) return '';
  const next = SETS.filter(s => ps.includes(s.paper) && !S.sets[s.id]).sort((a, b) => a.n - b.n || (a.paper < b.paper ? -1 : 1))[0];
  return next ? btn(next, 'here', '') : '';
};
const home = () => {
  const lv = S.level, ps = Object.keys(PAPER).filter(p => !lv || PAPER[p].lv.includes(lv));
  $('#app').innerHTML = `<div class="home"><div class="top"><div class="in">
<div class="head"><div><h1>English Bagrut practice</h1><p${D()}>${esc(T('sub'))}</p></div><button class="btn small" id="lang" lang="${li() ? 'he' : 'en'}">${li() ? 'עברית' : 'English'}</button></div>
${hero(ps)}<p class="lvq"${D()}>${esc(T('lvq'))}</p><div class="row levels" role="group" aria-label="${esc(T('lvq'))}">${[0, 3, 4, 5].map(n => `<button data-lv="${n}" aria-pressed="${lv === n}"${D()}>${n ? n + ' ' + esc(T('pts')) : esc(T('all'))}</button>`).join('')}</div>
<div class="books${lv ? ' two' : ''}"${lv === 0 ? '' : ''}>${ps.map(p => { const P = PAPER[p]; return `<section class="book"><b class="l">${p}</b><div class="m"><div class="lv"${D()}>${P.lv.join(' + ')} ${esc(T('pts'))}</div><div${D()}>${esc(T(p))}</div><div>${P.day}</div></div>
<div class="go">${SETS.filter(s => s.paper === p).map(s => { const x = S.sets[s.id], a = asks(s).length, d = x ? asks(s).filter(k => has(x.q[k.n])).length : 0; return `<button data-go="${s.id}"${D()}><span>${esc(T('prac'))} ${s.n}</span><small>${fin(s, x) ? esc(T('finished')) : d ? `<bdi dir="ltr">${d}/${a}</bdi>` : esc(T('begin'))}</small></button>`; }).join('')}</div></section>`; }).join('')}</div></div></div>
<details class="band"><summary class="in"${D()}>${esc(T('stepsT'))}</summary><div class="in"><ol class="steps">${[1, 2, 3, 4, 5].map(i => { const x = W['s' + i]; return `<li><b>${x[0]}</b><span${D()}>${wrapEn(x[1 + li()])}</span></li>`; }).join('')}</ol></div></details>
<details class="band tint"><summary class="in"${D()}>${esc(T('kindsT'))}</summary><div class="in"><div class="two">${[['c', 'CIRCLE'], ['w', 'WRITE']].map(([k, n]) => `<div class="rules"><span class="kind ${k}">${n}</span><ul${D()}>${T('k' + k).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></details>
<details class="band"><summary class="in"${D()}>${esc(T('realT'))}</summary><div class="in"><table class="papers">${Object.keys(REAL).map(p => `<tr><td>${p}</td><td>${REAL[p].map(u => `<a href="${OLD + u}.pdf" target="_blank" rel="noopener"${D()}>${esc(T(u[5] === '1' ? 'win' : 'sum', u.slice(0, 4)))}</a>`).join(' ')}${p === 'E' ? ` <a href="${MOE}files/Pop/0files/english/Chativa-Elyona/Bagrut/bandsLists.pdf" target="_blank" rel="noopener"${D()}>${wrapEn(T('bands'))}</a>` : ''}</td></tr>`).join('')}</table>
<p class="fine"${D()}>${wrapEn(T('old'))}</p><p style="margin-top:14px"><a href="https://pop.education.gov.il/tchumey_daat/english/chativa-elyona/bagrut-exam/bagrut-archives/" target="_blank" rel="noopener"${D()}>${esc(T('arch'))}</a></p><p class="fine"${D()}>${esc(T('fine'))}</p></div></details></div>`;
};

/* Start card of one practice */
const start = () => {
  const s = cur(), P = PAPER[s.paper], x = st();
  $('#app').innerHTML = `<div class="bar"><button class="tap" id="home" aria-label="${esc(T('home'))}">${BACK}</button><b>Paper ${s.paper}</b><button class="tap" id="lang">${li() ? 'עב' : 'EN'}</button></div>
<div class="start"><h1>Paper ${s.paper} · Practice ${s.n}</h1>
<dl class="facts"${D()}><div><dt>${esc(T('time'))}</dt><dd>${P.min} ${esc(T('min'))}</dd></div>${P.parts.map(([k, n]) => `<div><dt>${esc(T(k))}</dt><dd>${n} ${esc(T('p'))}</dd></div>`).join('')}<div><dt>${esc(T('dict'))}</dt><dd>${wrapEn(T(s.paper === 'E' ? 'dn' : 'dy'))}</dd></div><div><dt>${esc(T('day'))}</dt><dd><bdi>${P.day}</bdi></dd></div></dl>
${x ? `<div class="row"${D()}><button class="btn main" id="cont">${esc(T(x.done ? 'res' : 'cont'))}</button></div><h2${D()} style="font-size:20px">${esc(T('again'))}</h2>` : ''}
<div class="modes"><button${x ? '' : ' class="main"'} data-mode="practice"${D()}><b>${esc(T('mp'))}</b>${esc(T('mp2'))}</button><button data-mode="exam"${D()}><b>${esc(T('mt'))}</b>${esc(T('mt2'))}</button></div>
<label class="chk"${D()}><input type="checkbox" id="extra"> ${esc(T('extra'))}</label></div>`;
};

/* Text pane */
const textHTML = pi => {
  const s = cur(), pt = s.parts[pi], left = pt.gloss.slice();
  const words = t => { let h = esc(t); for (let i = left.length; i--;) { const g = esc(left[i][0]), at = h.indexOf(g); if (at >= 0 && !/<[^>]*$/.test(h.slice(0, at)) && !/<span[^>]*>[^<]*$/.test(h.slice(0, at)) && !/[a-z]/i.test(h[at - 1] || ' ')) { h = h.slice(0, at) + `<span class="gl" role="button" tabindex="0" data-he="${esc(left[i][1])}">${g}</span>` + h.slice(at + g.length); left.splice(i, 1); } } return h; };
  return `<h2>${esc(pt.title)}</h2>${pt.paras.map((p, i) => { const id = `${s.id}-t${pi + 1}p${i + 1}`; return `<div class="para" id="par${i + 1}"><button class="pb" data-au="${id}" aria-label="Listen to paragraph ${ROM[i]}">${ROM[i]}<span class="ic">${PLAY}</span></button><div><p data-p="${id}">${p.map((x, j) => `<span class="s" data-s="${j}">${words(x)}</span>`).join(' ')}</p>${s.paper === 'G' ? `<input class="map" id="map${i}" data-map="${i}" value="${esc(st().map?.[i] || '')}" placeholder="${esc(T('map'))}" aria-label="${esc(T('map'))} ${ROM[i]}"${D()} autocomplete="off">` : ''}</div></div>`; }).join('')}`;
};

/* Question pane */
const feedback = (x, r) => {
  const q = x.q; if (!r.st) return ''; const cls = r.st === 'try' ? 'no' : r.st === 'self' ? 'half' : r.st;
  const trap = r.tr.length ? q.tr?.[r.tr[r.tr.length - 1]] : ''; let h;
  if (r.st === 'try') return `<div class="fb no" role="status"${D()}><b class="h">${esc(T('no'))}</b><p>${esc(T(trap))}</p></div>`;
  if (q.t === 'open' || q.t === 'open2') {
    const model = q.t === 'open' ? [q.ans].map(a => (q.leads[0] ? q.leads[0] + ' ' : '') + a) : q.ans.map((a, i) => `${i + 1}. ${q.leads[i]} ${a}`);
    h = `<b class="h">${esc(T(r.auto ? 'idea' : 'cmp'))}</b>${model.map(m => `<p class="en" lang="en">${esc(m)}</p>`).join('')}`;
    if (!r.auto && has(r)) h += `<b>${esc(T('self'))}</b><div class="row">${[['ok', 'y'], ['half', 'h'], ['no', 'n']].map(([v, k]) => `<button class="btn small" data-self="${v}" aria-pressed="${r.selfd === v}"${r.selfd === v ? ' style="border-color:var(--ink)"' : ''}>${esc(T(k))}</button>`).join('')}</div>`;
    h += `${both(q.why)}<p style="font-size:15px">${esc(T('auto'))}</p>`;
  } else {
    h = `<b class="h">${esc(T(r.st === 'ok' ? 'yes' : r.st === 'half' ? (q.t === 'mc' ? 'half' : 'part') : 'no2'))}</b>`;
    if (trap && r.st !== 'ok' && !(q.t === 'mc' && r.st === 'half')) h += `<p>${esc(T(trap))}</p>`;
    if (q.why) h += both(q.why);
  }
  return `<div class="fb ${cls}" role="status"${D()}>${h}</div>`;
};
const qHTML = x => {
  const q = x.q, r = rec(x.n), s = cur(), dis = r.done || st().done ? ' disabled' : '', circle = q.t === 'mc' || q.t === 'two' || q.t === 'match', ex = exam();
  let h = `<div class="q"><span class="kind ${circle ? 'c' : 'w'}">${circle ? 'CIRCLE' : 'WRITE'}</span><span class="wide">${q.w ? `Paragraph ${ROM[q.w - 1]} · ` : ''}${q.p} points</span><button class="btn small row" data-au="${s.id}-q${x.n}" aria-label="${esc(T('listen'))}"><span class="ic">${PLAY}</span><span class="wide"${D()}>${esc(T('listen'))}</span></button>${!ex && !r.done && (q.he || q.w) ? `<button class="btn small" id="help"${D()}>${esc(T(hint(q, r) === 'giveup' ? 'giveup' : 'help'))}</button>` : ''}</div>`;
  if (q.t === 'match') {
    h += `<h3>Match three of the words to the definitions.</h3><p class="ins"${D()}>${esc(T('imat'))}</p><ul class="items">${q.items.map((w, i) => `<li><b>${i + 1}</b>${esc(w)}${r.done && !ex ? `<small lang="he">${esc(q.he[i])}</small>` : ''}</li>`).join('')}</ul>`;
    h += q.defs.map((d, j) => `<div class="def">${esc(d[0])}<div class="pick" role="group" aria-label="${esc(d[0])}">${q.items.map((_, i) => { const on = r.v?.[j] === i + 1; return `<button data-def="${j}" data-n="${i + 1}" aria-pressed="${on}"${dis} class="${r.done && !ex ? (d[1] === i + 1 ? 'good' : on ? 'bad' : '') : ''}">${i + 1}</button>`; }).join('')}</div></div>`).join('');
  } else {
    h += `<h3>${esc(q.q)}</h3>${q.he && !ex ? `<p id="qhe" dir="rtl" lang="he" class="ins"${r.he ? '' : ' hidden'}>${wrapEn(q.he)}</p>` : ''}<p class="ins"${D()}>${esc(T({ mc: 'icirc', two: 'itwo', open: q.leads?.[0] ? 'iopen' : 'iopen0', open2: 'iopen2' }[q.t]))}</p>`;
    if (q.o) h += `<div class="opts">${q.o.map((o, i) => { const on = q.t === 'two' ? (r.v || []).includes(i) : r.v === i, good = r.done && !ex && q.a.includes(i), bad = !ex && !good && (r.tr.includes(i)); return `<button class="opt${good ? ' good' : bad ? ' bad' : ''}" data-o="${i}" aria-pressed="${on}"${dis || (bad ? ' disabled' : '')}><i>${rom[i]}</i><span>${esc(o)}</span></button>`; }).join('')}</div>`;
    else h += q.leads.map((l, i) => `<div class="line"><label for="a${i}">${q.leads.length > 1 ? i + 1 + '. ' : ''}${esc(l || 'Answer:')}</label><input id="a${i}" data-a="${i}" value="${esc(r.v?.[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"${dis ? ' readonly' : ''}></div>`).join('');
  }
  return h;
};

/* Writing */
const essay = () => { const w = st().w || {}; return (w.one ? w.free || '' : (w.parts || []).filter(Boolean).join(w.g ? '\n' : ' ')).trim(); };
const count = t => (t.match(/\S*[A-Za-z0-9]\S*/g) || []).length;
const meter = () => {
  const s = cur(), w = s.writing, t = essay(), n = count(t), box = $('#meter'); if (!box) return;
  const cut = n && LEN[s.paper].find(([m]) => n < m); let m = n < w.min ? T('more', w.min - n) : n <= w.max ? T('good') : T('long');
  const zero = LEN[s.paper][0][0];
  box.innerHTML = `<div class="row"${D()}><b><bdi dir="ltr">${n} / ${w.min}–${w.max}</bdi> ${esc(T('words'))}</b><span>${esc(m)}</span></div><div class="meter${n >= w.min && n <= w.max ? ' good' : ''}"><i style="width:${Math.min(100, n / w.max * 100)}%"></i></div>${cut ? `<p class="ins"${D()}>${esc(n < zero ? T('zero', zero) : T('ded', cut[1]))}</p>` : ''}`;
  const low = t.toLowerCase(); $('#links').innerHTML = LINKS.map(l => `<span class="${low.includes(l.toLowerCase()) ? 'on' : ''}">${l}</span>`).join('');
  const sen = t.split(/(?<=[.?!])\s+/).filter(Boolean), tips = [];
  if (/(^|\s)i(\s|['’]|$)/.test(t)) tips.push('t1'); if (sen.some(x => /^[a-z]/.test(x))) tips.push('t2'); if (sen.some(x => count(x) > 32)) tips.push('t3'); if (n > 15 && !/[.?!]["”]?$/.test(t)) tips.push('t4');
  $('#tips').innerHTML = tips.length && !exam() ? `<b${D()}>${esc(T('tips'))}</b><ul${D()}>${tips.map(k => `<li>${wrapEn(T(k))}</li>`).join('')}</ul>` : '';
};
const topicNow = () => { const w = st().w, s = cur(); return s.paper === 'C' && w.topic >= 0 ? TOPICS[w.topic] + ' Give reasons to explain your opinion.' : s.writing.topic; };
const wHTML = () => {
  const s = cur(), g = s.writing, w = st().w ||= { parts: ['', '', '', '', ''], topic: -1, one: exam(), g: s.paper === 'G' }, own = w.topic < 0, ex = exam(), i = w.at ||= 0;
  const area = (id, v, rows) => `<textarea class="essay" id="${id}" rows="${rows}" spellcheck="false"${id === 'free' ? ' aria-label="Essay"' : ` aria-labelledby="pt"`}>${esc(v || '')}</textarea>`;
  const links = `<div class="sec"><b${D()}>${esc(T('link'))}</b><div class="words" id="links"></div></div>`;
  return `<div class="q"><span class="kind w">WRITE</span><span>${g.pts} points · ${g.min}–${g.max} words</span>${own ? `<button class="btn small row" data-au="${s.id}-w" aria-label="${esc(T('listen'))}"><span class="ic">${PLAY}</span><span class="wide"${D()}>${esc(T('listen'))}</span></button>` : ''}</div>
<div class="topic"><h3>${esc(topicNow())}</h3></div>
${w.one ? area('free', w.free, 10) : `<div class="part"><div class="dots" aria-hidden="true">${[0, 1, 2, 3, 4].map(k => `<i class="${k === i ? 'now' : w.parts[k] ? 'full' : ''}"></i>`).join('')}</div><span${D()}>${esc(T2('partn', i + 1, 5))}</span><b id="pt"${D()}>${esc(T('p' + (i + 1)))}</b><span class="frame">${FRAME[i]}</span>${area('w' + i, w.parts[i], 4)}</div>`}
<div id="meter" aria-live="off"></div><div class="sec" id="tips"></div>
${ex ? links : `<details class="sec"><summary class="btn small"${D()}>${esc(T('whelp'))}</summary>${links}
${own ? `<div class="two sec"><div><b${g.sides ? '' : D()}>${esc(g.sides?.[0] || T('for'))}</b><ul>${g.yes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><b${g.sides ? '' : D()}>${esc(g.sides?.[1] || T('against'))}</b><ul>${g.no.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
<details class="sec"><summary class="btn small"${D()}>${esc(T('model'))}</summary><p style="margin-top:12px;max-width:66ch">${esc(g.model)}</p></details>` : ''}</details>
<details class="sec"><summary class="btn small"${D()}>${esc(T('wopt'))}</summary>
${s.paper === 'C' ? `<label for="topic"${D()} style="display:block;margin-top:14px">${wrapEn(T('other'))}</label><select id="topic"><option value="-1">${esc(T('this'))}</option>${TOPICS.map((t, k) => `<option value="${k}"${w.topic === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}
<div class="row" style="margin-top:14px"${D()}><button class="btn small" data-one="0" aria-pressed="${!w.one}"${w.one ? '' : ' style="border-color:var(--orange)"'}>${esc(T('five'))}</button><button class="btn small" data-one="1" aria-pressed="${!!w.one}"${w.one ? ' style="border-color:var(--orange)"' : ''}>${esc(T('one'))}</button></div></details>`}
<div class="sec row"${D()}><button class="btn small" id="copyw">${esc(T('copy'))}</button></div><div id="copied"></div>`;
};

/* Results */
const sums = () => { const s = cur(), o = { read: [0, 0], voc: [0, 0] }; asks(s).forEach(x => { const k = x.k === 'v' ? 'voc' : 'read', r = st().q[x.n]; o[k][0] += r?.pts || 0; o[k][1] += x.q.p; }); return o; };
const cls = x => { const r = st().q[x.n]; if (!r) return ''; if (exam()) return has(r) ? 'ans' : ''; return r.done ? (r.st === 'self' && r.selfd ? r.selfd : r.st) : has(r) ? 'ans' : ''; };
const endHTML = () => {
  const s = cur(), a = asks(s);
  if (exam()) { const n = a.filter(x => !has(st().q[x.n])).length; return `<div${D()}><h3>${esc(T('end'))}</h3>${n ? `<p>${esc(T('left', n))}</p>` : ''}</div><div class="grid" style="margin-top:16px">${a.map(x => `<button data-q="${x.n}" class="${cls(x)}">${x.n}</button>`).join('')}</div>`; }
  const o = sums(), tot = o.read[0] + o.voc[0], max = o.read[1] + o.voc[1], tr = {}, skipped = a.filter(x => !st().q[x.n]?.done).length; let wait = 0;
  a.forEach(x => { const r = st().q[x.n]; if (!r) return; if (r.st === 'self' && !r.selfd) wait++; if (x.q.tr) r.tr.forEach(i => { const k = x.q.tr[i]; if (k) tr[k] = (tr[k] || 0) + 1; }); });
  const top = Object.entries(tr).sort((p, q) => q[1] - p[1])[0], f = n => Math.round(n * 10) / 10;
  return `<div${D()}><h3>${esc(T('score'))}</h3><div class="score">${f(tot)}<small> / ${max}</small></div>
${[['read', o.read], ['voc', o.voc]].filter(([, v]) => v[1]).map(([k, v]) => `<div class="sumrow"><span${D()}>${esc(T(k))}</span><div class="meter"><i style="width:${v[0] / v[1] * 100}%"></i></div><span><bdi dir="ltr">${f(v[0])} / ${v[1]}</bdi></span></div>`).join('')}
${s.writing ? `<div class="sumrow"><span${D()}>${esc(T('wri'))}</span><span${D()}>${esc(T('wnote'))}</span><span>${count(essay())} ${esc(T('words'))}</span></div>` : ''}
${skipped ? `<p style="margin-top:12px">${esc(T('left', skipped))}</p>` : ''}${wait ? `<div class="fb half"${D()}><p>${esc(T('wait', wait))}</p></div>` : ''}${top && top[1] > 1 ? `<div class="fb"${D()}><b>${esc(T('trap'))}</b><p>${esc(T('trap' + top[0], top[1]))}</p></div>` : ''}
<div class="sec"><b${D()}>${esc(T('qs'))}</b><div class="grid">${a.map(x => `<button data-q="${x.n}" class="${cls(x)}">${x.n}</button>`).join('')}</div></div>
</div><div class="sec row"${D()}><button class="btn" id="copyr">${esc(T('copy'))}</button><button class="btn" id="redo">${esc(T('again'))}</button></div><div id="copied"></div>`;
};
const report = () => { const s = cur(), o = sums(), f = n => Math.round(n * 10) / 10, L = [`Paper ${s.paper}, practice ${s.n} (${st().mode === 'exam' ? 'test' : 'practice'})`, `Reading: ${f(o.read[0])}/${o.read[1]}`]; if (o.voc[1]) L.push(`Vocabulary: ${f(o.voc[0])}/${o.voc[1]}`); const bad = asks(s).filter(x => !['ok'].includes(cls(x))).map(x => x.n); L.push(bad.length ? `Questions to go over: ${bad.join(', ')}` : 'All questions correct'); if (s.writing && essay()) L.push('', `Writing (${count(essay())} words): ${topicNow()}`, essay()); return L.join('\n'); };
const copy = t => { const box = $('#copied'), bad = () => { box.innerHTML = `<p${D()}>${esc(T('nocopy'))}</p><textarea class="essay" id="copybox" rows="6" readonly>${esc(t)}</textarea>`; $('#copybox').select(); }; try { navigator.clipboard.writeText(t).then(() => { box.innerHTML = `<p role="status"${D()}>${esc(T('copied'))}</p>`; }, bad); } catch { bad(); } };

/* Runner */
let tick;
const limit = () => PAPER[cur().paper].min * (st().extra ? 1.25 : 1) * 60;
const clock = () => { const e = $('#time span'); if (!e || !exam()) return; const l = Math.max(0, Math.round(limit() - (Date.now() - st().at) / 1000)); e.textContent = S.noclock && l ? T('clock') : `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`; if (!l && !e.parentNode.classList.contains('up')) { e.parentNode.classList.add('up'); note(T('up')); } };
const foot = (x, ss, c) => { // one main button, always in the same place
  const b = (id, t, main) => `<button class="btn${main ? ' main' : ''}" id="${id}"${D()}>${esc(T(t))}</button>`;
  if (rest) return b('brk', 'brk') + b('on', 'on', 1);
  const back = `<button class="btn back" id="prev"${x.step ? '' : ' disabled'} aria-label="${esc(T('prev'))}">${BACK}</button>`;
  if (c.k === 'end') return back + (exam() ? b('finish', 'fin', 1) : b('home2', 'home', 1));
  if (c.n && !exam() && !rec(c.n).done) return back + b('skip', 'skip') + b('check', 'check', 1);
  return back + b('next', c.k === 'read' ? 'toq' : 'next', 1);
};
const run = keep => {
  const s = cur(), x = st(), ss = steps(s); x.step = Math.min(x.step, ss.length - 1); const c = ss[x.step], one = rest || !(c.k === 'read' || c.k === 'q'), ex = exam(), foc = c.k === 'q' && !ex;
  const old = keep ? $('.text')?.scrollTop : 0, w0 = keep ? $('.work')?.scrollTop : 0, was = document.activeElement?.id; if (!keep) stop();
  const a = asks(s), did = a.filter(k => ex ? has(x.q[k.n]) : x.q[k.n]?.done).length;
  const title = rest ? T('rest') : c.n ? T2('qof', c.n, a.length) : c.k === 'read' ? T('txt') + (s.parts.length > 1 ? ' ' + (c.pi + 1) : '') : c.k === 'w' ? T('wt') : T(ex ? 'end' : 'score');
  const work = rest ? `<div class="rest"${D()}><h3>${esc(T('rest'))}</h3><p>${esc(T2('rest2', did, a.length))}</p><p class="ins">${esc(T('rest3'))}</p></div>` : c.k === 'read' ? `<div${D()}><h3>${esc(T('r1'))}</h3><ul class="ins" style="padding-inline-start:22px">${['r2', 'r3', ...(s.paper === 'G' ? ['r5'] : [])].map(k => `<li>${esc(T(k))}</li>`).join('')}</ul></div><div class="row"><button class="btn small" id="rate"${D()}>${esc(T(S.rate < 1 ? 'norm' : 'slow'))}</button></div>` : c.k === 'w' ? wHTML() : c.k === 'end' ? endHTML() : qHTML(c);
  $('#app').innerHTML = `<div class="run"><div class="bar"><button class="tap" id="home" aria-label="${esc(T('home'))}">${BACK}</button><b>Paper ${s.paper}<span class="wide"> · Practice ${s.n}</span></b>${ex ? `<button class="time" id="time" aria-label="${esc(T('clockh'))}"><span role="timer"></span></button>` : ''}${one ? '' : `<button class="tap${foc ? '' : ' grow'}" id="grow" aria-pressed="${big}"${D()}>${esc(T(big && foc ? 'foc' : 'full'))}</button>`}<button class="tap" id="size" aria-label="Text size">Aa</button><button class="tap" id="lang">${li() ? 'עב' : 'EN'}</button></div>
<div class="prog"><button id="list" aria-expanded="${list}" aria-controls="strip"${D()}><b>${esc(title)}</b><small>${esc(T('listq'))} ${list ? '▴' : '▾'}</small></button><div class="meter" role="progressbar" aria-label="${esc(title)}" aria-valuemin="0" aria-valuemax="${a.length}" aria-valuenow="${did}"><i style="width:${did / a.length * 100}%"></i></div>
<nav class="strip" id="strip" aria-label="Questions"${list ? '' : ' hidden'}>${ss.map((k, i) => `<button data-i="${i}" class="${k.n ? cls(k) : ''}"${i === x.step ? ' aria-current="step"' : ''}>${k.n || { read: s.parts.length > 1 ? 'Text ' + (k.pi + 1) : 'Text', w: 'Writing', end: 'Results' }[k.k]}</button>`).join('')}</nav></div>
<main class="split${one ? ' one' : ''}${big && !one ? ' big' : ''}">${one ? '' : `<section class="text${foc && !big ? ' focus' : ''}" tabindex="0" aria-label="Text">${textHTML(c.pi)}</section>`}<section class="work">${work}</section></main>
<div class="dock"><p id="note" role="status"${D()}></p>${c.n && !ex && !rest ? feedback(c, rec(c.n)) : ''}</div><div class="foot">${foot(x, ss, c)}</div></div>`;
  document.documentElement.style.setProperty('--fs', S.size);
  if (playing) $$(`[data-au="${playing}"] .ic`).forEach(i => i.innerHTML = STOP);
  if (c.k === 'q' && !rest) { $('#par' + c.q.w).classList.add('here'); if ((rec(c.n).done || rec(c.n).show) && !ex) mark(c.q); }
  if (keep) { if ($('.text')) $('.text').scrollTop = old; $('.work').scrollTop = w0; } else if (c.k === 'q' && !rest) seek(c.q.w);
  if (['check', 'next', 'on', 'help', 'list', 'grow'].includes(was)) ($('#' + was) || $('.foot .main'))?.focus({ preventScroll: true });
  if (c.k === 'w' && !rest) meter(); clearInterval(tick); if (ex) { clock(); tick = setInterval(clock, 1000); }
};
const seek = w => { const t = $('.text'), p = $('#par' + w); if (t && p) t.scrollTop = p.offsetTop - t.offsetTop - 8; };
const mark = q => q.ev.forEach(i => $(`#par${q.w} [data-s="${i}"]`)?.classList.add('mark'));
const seeMark = () => { const t = $('.text'), m = $('.s.mark'); if (t && m) { const a = m.getBoundingClientRect(), b = t.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom) t.scrollTop += a.top - b.top - 20; } };
const go = i => { const x = st(); x.step = i; x.t = Date.now(); big = rest = list = false; save(); run(); };
const fwd = () => { // the next part of the essay, a stop after every 4 questions, or the next step
  const x = st(), s = cur(), c = steps(s)[x.step], n = asks(s).length;
  if (c.k === 'w' && !x.w.one && x.w.at < 4) { x.w.at++; save(); return run(); }
  const stopHere = c.n && !exam() && !x.done && c.n % 4 === 0 && n - c.n > 1 && c.n > (x.br || 0) && asks(s).some(k => k.n <= c.n && k.n > c.n - 4 && x.q[k.n]?.done);
  if (stopHere) x.br = c.n; go(x.step + 1); if (stopHere) { rest = true; run(); }
};
const route = () => { const h = location.hash.slice(1); view = set(h) ? h : null; stop(); clearInterval(tick); big = rest = list = false; if (view && jump && st()) run(); else view ? start() : home(); jump = false; scrollTo(0, 0); };
const open = id => { if (location.hash.slice(1) === (id || 'home')) route(); else location.hash = id || 'home'; };

const app = $('#app');
app.addEventListener('click', e => {
  const b = e.target.closest('button,.gl'); $('.tip')?.remove(); if (!b) { if ($('.text.focus') && e.target.closest('.para:not(.here)')) { big = true; run(true); } return; } const d = b.dataset;
  if (b.classList.contains('gl')) return tip(b);
  if (d.lv !== undefined) { S.level = +d.lv; save(); return home(); }
  if (d.go) return open(d.go); if (d.resume) { jump = true; return open(d.resume); }
  if (d.au) return play(d.au);
  if (b.id === 'lang') { S.lang = li() ? 'he' : 'en'; save(); return $('.run') ? run(true) : view ? start() : home(); }
  if (b.id === 'home' || b.id === 'home2') return open();
  if (d.mode) { S.sets[view] = { mode: d.mode, step: 0, at: Date.now(), extra: $('#extra').checked, q: {}, map: [] }; save(); return run(); }
  if (b.id === 'cont') { rest = false; return run(); } if (b.id === 'redo') return start();
  if (!$('.run')) return;
  const s = cur(), x = st(), ss = steps(s), c = ss[x.step], q = c.q, r = c.n && rec(c.n);
  if (d.i) return go(+d.i); if (d.q) return go(ss.findIndex(k => k.n === +d.q));
  if (b.id === 'prev') { if (c.k === 'w' && !x.w.one && x.w.at) { x.w.at--; save(); return run(); } return go(x.step - 1); }
  if (b.id === 'next') return Date.now() - checked < 400 ? undefined : fwd(); // a double tap on Check must not jump over the feedback
  if (b.id === 'skip') return fwd(); if (b.id === 'on') { rest = false; return run(); } if (b.id === 'brk') return open();
  if (b.id === 'list') { list = !list; return run(true); }
  if (b.id === 'time') { S.noclock = !S.noclock; save(); return clock(); }
  if (b.id === 'size') { S.size = { 1: 1.15, 1.15: 1.3, 1.3: 1 }[S.size] || 1; save(); return document.documentElement.style.setProperty('--fs', S.size); }
  if (b.id === 'grow') { big = !big; run(true); if (c.k === 'q') seek(q.w); return; }
  if (b.id === 'rate') { S.rate = S.rate < 1 ? 1 : .8; au.playbackRate = S.rate; save(); return run(true); }
  if (d.o) { const i = +d.o; if (q.t === 'mc') r.v = r.v === i ? null : i; else { const v = r.v || []; r.v = v.includes(i) ? v.filter(k => k !== i) : [...v, i].slice(-2); } if (r.st === 'try') r.st = null; save(); return run(true); }
  if (d.def) { const v = r.v || [null, null, null], n = +d.n, j = +d.def; r.v = v.map((k, i) => i === j ? (k === n ? null : n) : k === n ? null : k); save(); return run(true); }
  if (b.id === 'help' && hint(q, r) !== 'giveup') { // one hint at a time: translation, paragraph, sentence
    const k = hint(q, r) || 'show'; r[{ tr: 'he', where: 'w', show: 'show' }[k]] = 1; big = false; save(); run(true);
    if (k === 'tr') $('.work').scrollTop = 0; else if (k === 'where') seek(q.w); else seeMark(); return note(T('h' + k, ROM[q.w - 1]));
  }
  if (b.id === 'check') {
    if (!has(r)) return note(T(q.t.startsWith('open') ? 'write1' : 'pick1')); if (q.t === 'two' && r.v.length < 2) return note(T('pick2'));
    if (q.t === 'match' && r.v.includes(null)) return note(T('imat'));
    grade(q, r); if (r.st === 'try') r.v = null; else { checked = Date.now(); big = false; } save(); run(true); return r.done && seeMark();
  }
  if (b.id === 'help') { big = false; grade(q, r, true); r.auto = false; if (r.st === 'ok') r.st = 'self'; r.pts = 0; save(); run(true); return seeMark(); }
  if (d.self) { r.selfd = d.self; r.pts = { ok: q.p, half: q.p / 2, no: 0 }[d.self]; save(); return run(true); }
  if (b.id === 'finish') { asks(s).forEach(k => { const z = rec(k.n); z.tr = []; grade(k.q, z, true); }); x.done = true; save(); return run(); }
  if (d.one) { const w = x.w; if (+d.one && !w.free) w.free = essay(); w.one = !!+d.one; save(); return run(true); }
  if (b.id === 'copyw') return copy(`${topicNow()}\n(${count(essay())} words)\n\n${essay()}`);
  if (b.id === 'copyr') return copy(report());
});
const tip = b => { const t = document.createElement('div'); t.className = 'tip'; t.dir = 'rtl'; t.lang = 'he'; t.setAttribute('role', 'status'); t.textContent = b.dataset.he; app.append(t); const r = b.getBoundingClientRect(); t.style.left = Math.max(8, Math.min(r.left, innerWidth - t.offsetWidth - 8)) + 'px'; t.style.top = (r.top > 60 ? r.top - t.offsetHeight - 6 : r.bottom + 6) + 'px'; };
app.addEventListener('scroll', () => $('.tip')?.remove(), true);
app.addEventListener('input', e => {
  const t = e.target, d = t.dataset; if (!st()) return;
  if (d.map) { (st().map ||= [])[+d.map] = t.value; return save(); }
  if (d.a) { const c = steps(cur())[st().step], r = rec(c.n); r.v = c.q.leads.map((_, i) => $('#a' + i).value); return save(); }
  if (t.id === 'topic') { st().w.topic = +t.value; save(); return run(true); }
  if (t.id === 'free') st().w.free = t.value; else if (/^w\d$/.test(t.id)) st().w.parts[+t.id[1]] = t.value; else return;
  save(); meter();
});
app.addEventListener('keydown', e => { if (e.key === 'Escape' && list) { list = false; run(true); } if (e.key === 'Enter' && e.target.dataset.a) { e.preventDefault(); $('#check') ? $('#check').click() : e.target.blur(); } if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('gl')) { e.preventDefault(); tip(e.target); } });
app.addEventListener('focusin', e => { if (e.target.dataset.a) $('.split')?.classList.add('type'); });
app.addEventListener('focusout', e => { if (e.target.dataset.a) $('.split')?.classList.remove('type'); });
addEventListener('hashchange', route);
const boot = d => { load(d); route(); if (d?.sets && view && st()) run(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
