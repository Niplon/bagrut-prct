// Clicks through every practice in both modes, with the correct answers, and checks the scoring.
// npm test, or: node test/run.js a1,g2
const { JSDOM } = require('jsdom'), fs = require('fs');
const path = require('path'), dir = path.join(__dirname, '..', 'site') + path.sep, errs = [], ids = process.argv[2] ? process.argv[2].split(',') : ['a', 'c', 'e', 'g'].flatMap(p => [1, 2, 3, 4].map(n => p + n));
const ok = (c, m) => { if (!c) errs.push('FAIL ' + m); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
function mk(ls) {
  const html = fs.readFileSync(dir + 'index.html', 'utf8').replace(/<link rel="stylesheet"[^>]*>/, '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script src[^>]*><\/script>/g, '');
  const w = new JSDOM(html, { url: 'https://x.test/', runScripts: 'outside-only', pretendToBeVisual: true }).window;
  w.scrollTo = () => { }; w.Element.prototype.scrollIntoView = () => { };
  w.HTMLMediaElement.prototype.play = function () { w._played = this.src; return Promise.resolve(); }; w.HTMLMediaElement.prototype.pause = () => { };
  w.navigator.clipboard = { writeText: t => { w._clip = t; return Promise.resolve(); } };
  w.addEventListener('error', e => errs.push(e.message));
  if (ls) w.localStorage.setItem('bagrut-practice-v1', ls);
  const data = fs.readFileSync(dir + 'data.js', 'utf8').replace('const SETS', 'var SETS').replace('const TOPICS', 'var TOPICS').replace('const TIMES', 'var TIMES');
  w.eval(data + fs.readFileSync(dir + 'app.js', 'utf8'));
  return w;
}
(async () => {
  for (const id of ids) for (const mode of ['practice', 'exam']) {
    const w = mk(), $ = s => w.document.querySelector(s), $$ = s => [...w.document.querySelectorAll(s)];
    const click = s => { const e = typeof s === 'string' ? $(s) : s; if (!e) { errs.push(id + mode + ' missing ' + s); return; } e.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); };
    const type = (e, v) => { e.value = v; e.dispatchEvent(new w.Event('input', { bubbles: true })); };
    ok($$('.book').length === 4, 'books'); click(`[data-go="${id}"]`); for (let t = 0; t < 400 && !$('.start'); t++) await sleep(5); ok($('.start'), 'start ' + id); click(`[data-mode="${mode}"]`); ok($('.text h2'), 'read');
    const S = w.SETS.find(s => s.id === id), all = [...S.parts.flatMap(p => p.qs), ...(S.vocab || [])];
    const gl = $$('.gl').length; ok(w.SETS.length === 16, 'sets'); ok(gl === S.parts[0].gloss.length, `${id} gloss ${gl}/${S.parts[0].gloss.length}`);
    click('.gl'); ok($('.tip') && $('.tip').textContent, 'tip'); click('[data-au]'); await sleep(1); ok(/audio\/.*mp3/.test(w._played), 'audio');
    let seen = 0, stops = 0; const fb = () => $('.dock .fb'); w.eval('{ const now = Date.now; window._skew = 0; Date.now = () => now() + window._skew; }');
    for (let g = 0; g < 80; g++) {
      w._skew += 1000; ok($$('.foot .main').length === 1, 'one main button');
      if ($('#on')) { stops++; ok(mode === 'practice', 'no stops in a test'); click('#on'); }
      const cur = $('.strip [aria-current]').textContent;
      if (/^\d+$/.test(cur)) {
        seen++; const q = all[+cur - 1];
        if (mode === 'practice') { click('#check'); ok($('#note').textContent, 'empty note ' + cur); ok(!$('#next') && $('#skip'), 'check before next');
          if (q.w) { ok($('.text.focus .para.here'), 'focus'); if (seen === 1) { click('.para:not(.here) p'); ok(!$('.text.focus'), 'full text'); } for (let k = q.he ? 3 : 2; k--;) { click('#help'); ok($('#note').textContent, 'hint ' + cur); } ok($('.s.mark') && (!q.he || !$('#qhe').hidden), 'hints ' + cur); } }
        if (q.t === 'mc') {
          if (mode === 'practice') { const bad = (q.a[0] + 1) % q.o.length; click(`[data-o="${bad}"]`); click('#check'); ok($('.fb.no'), 'retry'); ok($(`[data-o="${bad}"]`).disabled, 'bad disabled'); }
          click(`[data-o="${q.a[0]}"]`);
        }
        if (q.t === 'two') q.a.forEach(i => click(`[data-o="${i}"]`));
        if (q.t === 'match') q.defs.forEach((d, j) => click(`[data-def="${j}"][data-n="${d[1]}"]`));
        if (q.t === 'open') type($('#a0'), q.ans.split(' / ')[0]);
        if (q.t === 'open2') { type($('#a0'), q.ans[1]); type($('#a1'), q.ans[0]); }
        if (mode === 'practice') { click('#check'); ok(fb() && !$('.fb.no'), `${id} q${cur} fb`); click('#next'); ok($('.strip [aria-current]').textContent === cur, 'double tap'); w._skew += 1000; if (q.w) ok($('.s.mark'), 'mark ' + cur); }
        else ok(!$('.fb') && !$('#check'), 'exam no fb');
      }
      if (cur === 'Writing') {
        if (mode === 'practice') { S.writing.model.split(/(?<=\.) /).slice(0, 5).forEach((t, i) => { ok($$('.part textarea').length === 1, 'one part'); type($('#w' + i), t); if (i < 4) click('#next'); }); ok($$('#links .on').length >= 2, 'links'); click('[data-one="1"]'); ok($('#free').value.length > 50, 'free'); }
        else { type($('#free'), S.writing.model); const t = $('#time').textContent; click('#time'); ok($('#time').textContent !== t, 'hide clock'); }
        ok(/\d+ \//.test($('#meter').textContent), 'meter');
      }
      if (cur === 'Results') {
        if (mode === 'exam') click('#finish');
        const sc = $('.score').textContent, max = 100 - (S.writing ? S.writing.pts : 0);
        console.log(id, mode, seen, 'questions, score', sc, $('.fb') ? $('.fb').textContent : '');
        if (mode === 'exam') ok(sc.startsWith(max + ' /'), id + ' exam full ' + sc);
        click('#copyr'); await sleep(1); if (id === 'e1' || id === 'c1') console.log(w._clip);
        click('.grid [data-q="1"]'); ok(fb() && $('.s.mark'), 'review'); ok(stops === (mode === 'exam' ? 0 : Math.floor((all.length - 2) / 4)), id + ' stops ' + stops); break;
      }
      click('#next');
    }
    const w2 = mk(w.localStorage.getItem('bagrut-practice-v1')); ok(/הסתיים|\d+\/\d+/.test(w2.document.querySelector(`[data-go="${id}"]`).textContent), 'persist');
  }
  console.log(errs.length ? [...new Set(errs)] : 'ALL OK'); process.exit(errs.length ? 1 : 0);
})();
