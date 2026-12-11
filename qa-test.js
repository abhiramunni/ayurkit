/* AyurKit QA — headless jsdom, no external resources.
   Hand-verified seed expectations (computed from the seed data):
   QUIZ: 9 questions, 27 options. Seed answers [0,1,0,2,0,1,0,2,0] ->
     Vata Q1,Q3,Q5,Q7,Q9 = 5; Pitta Q2,Q6 = 2; Kapha Q4,Q8 = 2.
     Dominant Vata 56% (5/9=55.6), Pitta 22%, Kapha 22%.
   ROUTINE: 10 steps, seeds s0,s1,s2,s6 done -> 4 of 10, ring 40%.
     Next not-done = s3 Oil pulling, 6:20 AM.
   SLEEP: 6 entries Dec 5-10. Hours 7.5+6.5+8+7+6+7.5 = 42.5, avg 7.08 -> 7.1.
     Digestion 3 on Dec 5,7,8,10 -> 4 of 6 light. Newest row first: Thu, 10 Dec.
   REMEDIES: 12. Search "sleep" -> r1 Golden milk + r6 Sesame oil massage = 2.
     Vata filter -> r1,r2,r3,r4,r6,r7,r10,r11 = 8. Pitta -> r4,r5,r10,r12 = 4.
     Kapha -> r1,r2,r4,r7,r8,r9,r10 = 7.
   FOOD: 3 dosha cards, 8 list items each (4 favour + 4 avoid). GUIDES: 6.
   SLEEP SAVE: draft 7.5h + Light -> 7 entries, avg (42.5+7.5)/7 = 7.14 -> 7.1,
     light 5 of 7. Saving again -> still 7 (update in place).
   REMOVE-SAMPLES (after that save) -> sleep 1 entry (today), quiz 0, routine 0/10.
   ERASE-ALL -> sleep 0, avg "—", quiz 0, routine 0/10.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/ayurkit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc
});
const { window } = dom;
const { document } = window;

let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL: ' + name); }
}
function txt(id) { const el = document.getElementById(id); return el ? el.textContent.trim() : null; }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function q(sel) { return document.querySelector(sel); }
function qa(sel) { return Array.from(document.querySelectorAll(sel)); }

(async () => {
  await sleep(300);

  // ---- static structure ----
  ok(document.title.indexOf('AyurKit') === 0, 'title starts AyurKit');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html), 'no pictographic emoji in file');
  ok(document.body.textContent.indexOf('undefined') === -1, 'no "undefined" in rendered text');
  ok(q('.hero img') && q('.hero img').getAttribute('src') === 'ayurkit-hero.webp', 'hero photo src');
  ok(q('.band img') && q('.band img').getAttribute('src') === 'ayurkit-flatlay.webp', 'flat-lay photo src');
  ok(qa('#guideGrid .guide').length === 6, '6 guides rendered');
  ok(qa('#foodGrid .food').length === 3, '3 dosha food cards');
  ok(qa('#foodGrid .food li').length === 24, '24 food list items (3x8)');

  // ---- quiz seeds ----
  ok(qa('#quizBox .quiz-q').length === 9, '9 quiz questions');
  ok(qa('#quizBox .opt').length === 27, '27 quiz options');
  ok(txt('quizCount') === '9 of 9 answered', 'quiz count 9/9, got ' + txt('quizCount'));
  ok(txt('quizDominant') === 'Vata — the quick one', 'dominant Vata, got ' + txt('quizDominant'));
  ok(txt('quizTop') === 'Vata 56%', 'quiz top Vata 56%, got ' + txt('quizTop'));
  ok(txt('stQuiz') === 'Vata · 56%', 'stat quiz Vata 56%, got ' + txt('stQuiz'));
  var barVals = qa('#doshaBars .val').map(e => e.textContent);
  ok(barVals.join(',') === '56%,22%,22%', 'dosha bars 56/22/22, got ' + barVals.join(','));
  ok(qa('#wheelSvg path').length === 3, 'wheel has 3 arcs');
  ok(q('#wheelSvg').textContent.indexOf('Vata') !== -1, 'wheel labels Vata');

  // ---- routine seeds ----
  ok(qa('#routineList .step').length === 10, '10 routine steps');
  ok(qa('#routineList .step.done').length === 4, '4 routine steps done');
  ok(txt('routineCount') === '4 of 10 done', 'routine count 4/10, got ' + txt('routineCount'));
  ok(txt('routinePct') === '40%', 'routine ring 40%, got ' + txt('routinePct'));
  ok(txt('routineNext') === 'Next: Oil pulling — 6:20 AM', 'next step oil pulling, got ' + txt('routineNext'));
  ok(txt('stRoutine') === '4 of 10', 'stat routine 4 of 10');

  // ---- remedies seeds ----
  ok(qa('#remedyGrid .remedy').length === 12, '12 remedy cards');
  ok(txt('sleepChip') === '4 of 6 mornings felt light', 'sleep chip 4 of 6, got ' + txt('sleepChip'));

  // ---- sleep seeds ----
  ok(txt('sleepAvg') === '7.1 h', 'sleep avg 7.1 h, got ' + txt('sleepAvg'));
  ok(txt('stSleep') === '7.1 h', 'stat sleep 7.1 h');
  ok(qa('#sleepList .day-row').length === 6, '6 sleep rows');
  ok(qa('#sleepList .day-row')[0].textContent.indexOf('Thu, 10 Dec') === 0, 'newest sleep row Thu 10 Dec');
  ok(qa('#sleepList .day-row')[0].textContent.indexOf('7.5 h') !== -1, 'Thu row 7.5 h');

  // ---- intro skip ----
  ok(q('#intro') && !q('#intro').classList.contains('hide'), 'intro visible at load');
  q('#intro').click();
  await sleep(100);
  ok(q('#intro').classList.contains('hide'), 'intro hides on tap');

  // ---- quiz interaction: change Q1 answer to Pitta ----
  var q1opts = qa('.quiz-q[data-q="0"] .opt');
  q1opts[1].click();
  await sleep(50);
  ok(txt('quizTop') === 'Vata 44%', 'after Q1->Pitta, top Vata 44%, got ' + txt('quizTop'));
  ok(txt('stQuiz') === 'Vata · 44%', 'stat quiz Vata 44%');
  var barVals2 = qa('#doshaBars .val').map(e => e.textContent);
  ok(barVals2.join(',') === '44%,33%,22%', 'dosha bars 44/33/22, got ' + barVals2.join(','));

  // ---- retake ----
  q('#quizRetake').click();
  await sleep(50);
  ok(txt('quizCount') === '0 of 9 answered', 'retake resets to 0/9, got ' + txt('quizCount'));
  ok(txt('quizDominant') === 'Not taken yet', 'retake shows Not taken yet');
  ok(txt('stQuiz') === 'Not yet known', 'stat quiz Not yet known');
  ok(q('#wheelSvg').textContent.indexOf('Take the quiz') !== -1, 'wheel shows Take the quiz state');

  // ---- routine toggle: step 3 (oil pulling) ----
  q('.step[data-step="3"] .tick').click();
  await sleep(50);
  ok(txt('routineCount') === '5 of 10 done', 'routine 5/10 after tick, got ' + txt('routineCount'));
  ok(txt('routinePct') === '50%', 'routine ring 50%');
  ok(txt('routineNext') === 'Next: Abhyanga — oil massage — 6:30 AM', 'next step abhyanga, got ' + txt('routineNext'));

  // ---- remedies: search + filters ----
  var search = q('#remedySearch');
  search.value = 'sleep'; search.dispatchEvent(new window.Event('input', { bubbles: true }));
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 2, 'search sleep -> 2 remedies');
  search.value = ''; search.dispatchEvent(new window.Event('input', { bubbles: true }));
  await sleep(50);
  q('.chip[data-filter="Vata"]').click();
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 8, 'Vata filter -> 8 remedies');
  q('.chip[data-filter="Pitta"]').click();
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 4, 'Pitta filter -> 4 remedies');
  q('.chip[data-filter="Kapha"]').click();
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 7, 'Kapha filter -> 7 remedies');
  q('.chip[data-filter="all"]').click();
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 12, 'All filter -> 12 remedies');

  // ---- remedy modal + star ----
  qa('#remedyGrid .remedy')[0].click();
  await sleep(50);
  ok(q('#modalBack').classList.contains('open'), 'modal opens on card click');
  ok(txt('modalTitle') === 'Golden milk', 'modal title Golden milk, got ' + txt('modalTitle'));
  ok(qa('#modalSteps li').length === 3, 'modal has 3 steps');
  ok(txt('modalCaution').indexOf('pepper') !== -1, 'modal caution mentions pepper');
  q('#modalStar').click();
  await sleep(50);
  ok(q('#modalStar').textContent.indexOf('Starred') === 0, 'star button flips to Starred');
  q('#modalClose').click();
  await sleep(50);
  ok(!q('#modalBack').classList.contains('open'), 'modal closes');
  q('.chip[data-filter="starred"]').click();
  await sleep(50);
  ok(qa('#remedyGrid .remedy').length === 1, 'starred filter -> 1 remedy');
  q('.chip[data-filter="all"]').click();
  await sleep(50);

  // ---- sleep save (today = Fri 11 Dec) ----
  q('#sleepSave').click();
  await sleep(50);
  ok(qa('#sleepList .day-row').length === 7, '7 sleep rows after save');
  ok(qa('#sleepList .day-row')[0].textContent.indexOf('Fri, 11 Dec') === 0, 'new row Fri 11 Dec first');
  ok(txt('sleepAvg') === '7.1 h', 'avg still 7.1 h after save, got ' + txt('sleepAvg'));
  ok(txt('sleepChip') === '5 of 7 mornings felt light', 'chip 5 of 7 after save, got ' + txt('sleepChip'));
  q('#sleepSave').click();
  await sleep(50);
  ok(qa('#sleepList .day-row').length === 7, 'second save same day still 7 rows (update in place)');

  // ---- remove samples ----
  q('#removeSamples').click();
  await sleep(50);
  ok(qa('#sleepList .day-row').length === 1, 'remove samples leaves 1 sleep row (today)');
  ok(txt('stSleep') === '7.5 h', 'stat sleep 7.5 h after remove samples, got ' + txt('stSleep'));
  ok(txt('quizCount') === '0 of 9 answered', 'remove samples resets quiz');
  ok(txt('routineCount') === '0 of 10 done', 'remove samples resets routine');

  // ---- erase all (two-tap) ----
  q('#eraseAll').click();
  await sleep(50);
  ok(q('#eraseAll').getAttribute('data-arm') === '1', 'erase arms on first tap');
  q('#eraseAll').click();
  await sleep(50);
  ok(qa('#sleepList .day-row').length === 0, 'erase all leaves 0 sleep rows');
  ok(txt('sleepAvg') === '—', 'sleep avg dash after erase');
  ok(txt('routineCount') === '0 of 10 done', 'routine 0 after erase');

  // ---- coach appears on first visit (intro was 4s, coach at ~4.7s) ----
  await sleep(5200);
  ok(q('#coach').classList.contains('open'), 'coach opens on first visit');
  ok(txt('coachTitle') === 'First, find your dosha', 'coach step 1 title');
  q('#coachNext').click();
  await sleep(50);
  ok(txt('coachTitle') === "Then, follow today's routine", 'coach step 2 title, got ' + txt('coachTitle'));
  q('#coachNext').click();
  await sleep(50);
  ok(txt('coachTitle') === 'Keep the remedies close', 'coach step 3 title');
  q('#coachNext').click();
  await sleep(50);
  ok(!q('#coach').classList.contains('open'), 'coach closes after step 3');

  // ---- jsdom errors ----
  ok(errors.length === 0, 'zero uncaught JS errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));

  console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail || errors.length ? 1 : 0);
})();
