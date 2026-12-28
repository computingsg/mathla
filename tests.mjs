// Verifies every practice question: answer keys parse, MCQ indexes valid, compare symbols valid,
// and the stored answers pass the same checker the site uses.
import { TOPICS } from './js/content/index.js';
import { readdirSync, readFileSync } from 'node:fs';
import { checkQuestion, checkBlank, answerText, THINK } from './js/engine.js';
import { diagnose, feedback } from './js/marking.js';
import { UNITS, boxContext } from './js/units.js';
import { getQ, setQ, noteMiss, noteShown, noteSolved, topicScore, scoreLine, resetAll } from './js/store.js';
let n = 0, bad = 0;
const fail = (t, q, m) => { bad++; console.log(`FAIL ${t}/${q.id}: ${m}`); };
for (const [tid, t] of Object.entries(TOPICS)) {
  const ids = new Set();
  const all = [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])];
  if (t.types) for (const ty of t.types) { const m = ty.master; if (!m || !m.prompt || !m.steps?.length) console.log(`FAIL ${tid}: type "${ty.title}" has no worked master problem`), bad++; }
  for (const q of all) {
    n++;
    if (ids.has(q.id)) fail(tid, q, 'duplicate id'); ids.add(q.id);
    if (q.think !== undefined && !THINK[q.think]) fail(tid, q, 'unknown think label ' + q.think);
    if (!q.hint) fail(tid, q, 'no hint'); if (!q.solution) fail(tid, q, 'no solution');
    if (q.type === 'mcq') {
      const ans = [].concat(q.answer);
      if (ans.some(a => a < 0 || a >= q.options.length)) fail(tid, q, 'answer index out of range');
      if (!checkQuestion(q, ans)) fail(tid, q, 'own answer fails');
      if (new Set(q.options).size !== q.options.length) fail(tid, q, 'duplicate options');
    } else if (q.type === 'compare') {
      if (q.pairs.some(p => !['<', '=', '>'].includes(p[2]))) fail(tid, q, 'bad symbol');
      if (!checkQuestion(q, q.pairs.map(p => p[2]))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'blanks') {
      const slots = new Set([...q.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
      if (slots.size !== q.blanks.length) fail(tid, q, `template has ${slots.size} slots, ${q.blanks.length} blanks`);
      if (!checkQuestion(q, q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'proof') {
      if (!q.checklist || q.checklist.length < 2) fail(tid, q, 'proof needs a checklist');
    } else fail(tid, q, 'unknown type ' + q.type);
  }
}
// Pilot features: try-first answers, the opening puzzle, and its expression checks.
for (const [tid, t] of Object.entries(TOPICS)) {
  const tries = (t.types || []).map((ty, k) => [`try${k + 1}`, ty.master?.try]).filter(x => x[1]);
  if (t.hook) {
    tries.push(['hook-try', t.hook.try]);
    for (const r of t.hook.build?.rows || []) { n++; if (!checkBlank({ kind: 'expr', answer: r.answer }, r.show || r.answer)) { bad++; console.log(`FAIL ${tid}/hook build: ${r.answer}`); } }
    const q = t.hook.decide;
    if (q) { n++; if (!q.hint || !q.solution) fail(tid, q, 'hook question needs hint and solution'); if (!checkQuestion(q, q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails'); }
  }
  for (const [name, spec] of tries) {
    n++;
    const slots = new Set([...spec.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
    if (slots.size !== spec.blanks.length) { bad++; console.log(`FAIL ${tid}/${name}: template slots`); }
    if (!spec.blanks.every(b => checkBlank(b, answerText(b)))) { bad++; console.log(`FAIL ${tid}/${name}: own answer fails`); }
    if (spec.nudge && typeof spec.nudge(spec.blanks.map(() => '1')) !== 'string') { bad++; console.log(`FAIL ${tid}/${name}: nudge`); }
  }
}
// parser sanity
const pc = [[{ answer: 0.625 }, '.625', true], [{ answer: 0.625 }, '5/8', true], [{ answer: 2.75 }, '2 3/4', true], [{ answer: 30 }, '30 cm', true], [{ answer: 30 }, '₭30', true], [{ answer: 30 }, '3O', false], [{ answer: 7 }, '', false], [{ answer: -5 }, '-5', true], [{ answer: -5 }, '−5', true], [{ answer: -5 }, '5', false], [{ answer: -1.75 }, '-1 3/4', true], [{ answer: -0.75 }, '-3/4', true]];
pc.push([{ kind: 'set', answer: [3, 5] }, '5 or 3', true], [{ kind: 'set', answer: [3, 5] }, '3', false], [{ kind: 'set', answer: [-0.5, 4] }, 'x=-1/2, x=4', true],
  [{ kind: 'pair', answer: [2, -1] }, '(2, −1)', true], [{ kind: 'pair', answer: [2, -1] }, '(-1, 2)', false],
  [{ kind: 'ineq', answer: 'm<2' }, '2>m', true], [{ kind: 'ineq', answer: 'm<2' }, 'm<=2', false], [{ kind: 'ineq', answer: '-1<=x<3' }, '-1 ≤ x < 3', true],
  [{ kind: 'expr', answer: '3x-4' }, '-(4-3x)', true], [{ kind: 'expr', answer: '3x-4', simplified: true }, '-(4-3x)', false], [{ kind: 'expr', answer: '3x-4' }, '3x+4', false]);
pc.push([{ answer: 2.5 }, '2,5', true], [{ answer: 125000 }, '125.000', false], [{ answer: 125000 }, '125 000 kip', false], [{ answer: 125000 }, '125,000₭', false], [{ answer: 1.25 }, '1,25', true], [{ answer: 1200 }, '1,200', false], [{ answer: 45 }, '45 ນາທີ', true], [{ answer: 3.5 }, '3,5 km', true], [{ kind: 'set', answer: [3, 5] }, '3 ແລະ 5', true],
  // A decimal comma is not a thousands comma: "2,5" is never 25.
  [{ answer: 25 }, '2,5', false], [{ answer: 125 }, '1,25', false], [{ answer: 1250000 }, '1,250,000', false], [{ answer: 1250000 }, '1.250.000', false],
  // Counting words, and short ways to write kip.
  [{ answer: 7 }, '7 ໜ່ວຍ', true], [{ answer: 7 }, '7 ໜ່ວຍໝາກມ່ວງ', true], [{ answer: 3 }, '3 ວິທີ', true], [{ answer: 24 }, '24 cm³', true],
  [{ answer: 30000 }, '30 ພັນ', true], [{ answer: 30 }, '30 ພັນກີບ', true], [{ answer: 35000 }, '35k', true], [{ answer: 1500000 }, '1,5 ລ້ານ', true], [{ answer: 30000 }, '3 ໝື່ນ', true], [{ answer: 35 }, '໓໕', true], [{ answer: 2.5 }, '໒,໕ kg', true], [{ answer: 25 }, '໒,໕', false], [{ answer: 35000 }, '35\u00a0000 ກີບ', false], [{ answer: 5 / 8 }, '໕/໘', true], [{ answer: 5 / 8 }, '໑໐/໑໖', false], [{ answer: 7 }, '8 ໜ່ວຍ', false]);
for (const [b, v, exp] of pc) if (checkBlank(b, v) !== exp) { bad++; console.log('PARSER FAIL', b, v); }
// ----- marking: what is said about a wrong answer -----
// [template, blanks, typed, expected kind, expected reason per box, words the feedback must have, words it must not have]
const one = (a, extra = {}) => [{ answer: a, ...extra }];
const same = 'has the right value|equal to|simplest';
const marks = [
  ['The 8 is worth {0}.', one(80), ['2/4'], 'value', 'value', 'does not have the right value', same],
  ['The 8 is worth {0}.', one(80), ['80 kg'], 'nearly', 'unit', 'unit', 'right value'],
  ['The 8 is worth {0}.', one(80), ['80'], '', '', '', ''],
  ['{0}', one(0.5), ['2/4'], 'nearly', 'form', 'simplest form', ''],
  ['{0}', one(0.5), ['2/6'], 'value', 'value', 'does not have the right value', 'simplest'],
  ['{0}', one(0.5), ['1/0'], 'entry', 'zero', 'cannot be', same],
  ['{0}', one(0.5), ['3O'], 'entry', 'syntax', 'cannot read', same],
  ['{0} tens and {1} ones', [{ answer: 4 }, { answer: 7 }], ['8/2', '6'], 'value', 'form,value', 'Answer 1 has the right value|Answer 2 is not right', ''],
  ['{0} tens and {1} ones', [{ answer: 4 }, { answer: 7 }], ['4 tens', '7 ones'], '', ',', '', ''],
  ['{f:0,1}', [{ answer: 1 }, { answer: 2 }], ['2', '4'], 'nearly', 'form,form', 'simplest form', ''],
  ['{f:0,1}', [{ answer: 1 }, { answer: 2 }], ['2', '6'], 'value', 'value,value', 'not right', 'simplest'],
  ['{f:0,1}', [{ answer: 1 }, { answer: 2 }], ['1', '0'], 'entry', ',zero', 'cannot be', same],
  ['{f:0,1} of the tank', [{ answer: 1 }, { answer: 3 }], ['4', '12'], 'nearly', 'form,form', 'simplest form', ''], // from mathth L5, Q8
  ['{f:0,1} of the tank', [{ answer: 1 }, { answer: 3 }], ['2', '4'], 'value', 'value,value', 'not right', 'simplest'],
  ['{f:0,1}', [{ answer: 6 }, { answer: 8 }], ['3', '4'], 'nearly', 'equal,equal', 'another form', 'simplest'],
  ['{f:0,1} and {2}', [{ answer: 1 }, { answer: 2 }, { answer: 9 }], ['2', '4', '8'], 'value', 'form,form,value', 'simplest form|Answer 3 is not right', ''],
  // kip: a box may ask for kip or for thousand kip
  ['{0} kip', one(30000), ['30 000 ກີບ'], 'entry', 'sep', '20000', ''], ['{0} kip', one(30000), ['₭30,000'], 'entry', 'sep', '20000', ''], ['{0} kip', one(30000), ['30 ພັນກີບ'], '', '', '', ''], ['{0} kip', one(30000), ['30k'], '', '', '', ''],
  ['{0} kip', one(30), ['30 thousand kip'], 'nearly', 'unit', 'in <b>kip</b>', ''], ['{0} kip', one(30000), ['30'], 'value', 'value', '', 'unit'],
  ['{0} thousand kip', one(30), ['30 thousand kip'], '', '', '', ''], ['{0} ພັນກີບ', one(30), ['໓໐ ພັນກີບ'], '', '', '', ''], ['{0} thousand kip', one(30), ['30 ພັນ'], '', '', '', ''], ['{0} thousand kip', one(30), ['30 000 kip'], 'entry', 'sep', '20000', ''],
  ['{0} thousand kip', one(30), ['30 kip'], 'nearly', 'unit', 'thousand kip', ''], ['{0} ພັນກີບ', one(30), ['30000'], 'value', 'value', '', 'unit'], ['{0} kip', one(30000), ['30000 kg'], 'nearly', 'unit', 'kip', ''],
  // Lao unit words, counting words and digits
  ['{0} ນາທີຫຼັງຈາກນັ້ນ', one(45), ['45 minutes'], '', '', '', ''], ['{0} ນາທີ', one(45), ['໔໕ ນາທີ'], '', '', '', ''], ['{0} ນາທີ', one(45), ['45 ຊົ່ວໂມງ'], 'nearly', 'unit', 'minutes', ''], ['{0} minutes', one(45), ['45 ວິ'], 'nearly', 'unit', 'minutes', ''],
  ['{0} m/ນາທີ', one(70), ['70 m/min'], '', '', '', ''], ['{0} m/min', one(70), ['70 m'], 'nearly', 'unit', 'm/min', ''], ['{0} ວິທີ', one(6), ['6 ວິທີ'], '', '', '', ''], ['{0} ວິທີ', one(6), ['6 ວິ'], 'nearly', 'unit', '', ''],
  ['<i>f</i> = {0} &nbsp; <i>g</i> = {1}', [{ answer: 2 }, { answer: 5 }], ['2 g', '5'], 'nearly', 'unit,', 'does not use the one you typed', 'in <b>g'], ['five {0}s', one(10), ['10'], '', '', '', ''], ['five {0}s', one(10), ['10 seconds'], 'nearly', 'unit', 'does not use', ''], ['{0}&nbsp;cm', one(3), ['3 m'], 'nearly', 'unit', 'cm', ''],
  ['{0}', one(7), ['7 ໜ່ວຍໝາກມ່ວງ'], '', '', '', ''], ['{0} cm', one(7), ['7 ໂຕ'], 'nearly', 'unit', 'cm', ''],
  ['{0} kg', one(2.5), ['໒,໕ ກິໂລ'], '', '', '', ''], ['{0}', one(0.5), ['໒/໔'], 'nearly', 'form', 'simplest form', ''], ['{0}', one(0.5), ['໑/໐'], 'entry', 'zero', 'cannot be', same], ['{0}', one(0.5), ['໒/໖'], 'value', 'value', 'does not have the right value', 'simplest'],
  ['{0} m²', one(12), ['12 m2'], '', '', '', ''], ['{0} m²', one(12), ['12 sq m'], '', '', '', ''], ['{0} m²', one(12), ['12 m'], 'nearly', 'unit', 'm²', ''], ['{0} m', one(12), ['12 m²'], 'nearly', 'unit', 'in <b>m</b>', ''],
  ['{0} km/h', one(60), ['60 km / h'], '', '', '', ''], ['{0} km/h', one(60), ['60 h'], 'nearly', 'unit', 'km/h', ''], ['{0} hours', one(3), ['3 km/h'], 'nearly', 'unit', 'hours', ''], ['{0} minutes', one(3), ['3 min'], '', '', '', ''],
  ['{0} cm', one(300), ['3 m'], 'nearly', 'unit', 'cm', ''], ['{0} kg', one(80), ['80 kg'], '', '', '', ''], ['{0} pupils', one(20), ['20 pupils.'], '', '', '', ''], ['{0} pupils', one(20), ['20 apples'], 'entry', 'syntax', 'just the number', ''],
  ['{0}', [{ kind: 'expr', answer: '3x-4', simplified: true }], ['-(4-3x)'], 'nearly', 'brackets', 'brackets', ''],
];
for (const [template, blanks, typed, kind, whys, has, not] of marks) {
  const q = { type: 'blanks', template, blanks }, d = diagnose(q, typed), text = d.ok ? '' : feedback(q, typed, d);
  const miss = d.kind !== kind || d.whys.join(',') !== whys || (has && !has.split('|').every(w => text.includes(w))) || (not && not.split('|').some(w => text.includes(w)));
  if (miss) { bad++; console.log(`FAIL marking ${template} ${typed}: ${d.kind} [${d.whys}] ${text}`); }
}
// the printed unit is accepted, and a contradictory one is not, in every number box on the site, in English and in Lao
const LAO = Object.assign({}, ...readdirSync(new URL('./js/i18n/lo/topics/', import.meta.url)).map(f => JSON.parse(readFileSync(new URL('./js/i18n/lo/topics/' + f, import.meta.url), 'utf8'))));
let units = 0;
for (const [tid, t] of Object.entries(TOPICS)) (t.practice || []).forEach((q, k) => {
  if (q.type !== 'blanks') return;
  const lo = LAO[`${tid}|practice.${k}.template`]?.[1], en = boxContext(q);
  for (const ctx of [en, boxContext({ ...q, template: lo ?? q.template })]) q.blanks.forEach((b, i) => {
    if (b.kind) return;
    const a = answerText(b), u = ctx[i]?.unit, wrong = u === 'kg' ? 'cm' : 'kg';
    if (u !== en[i]?.unit) fail(tid, q, `unit ${en[i]?.unit || 'none'} in English, ${u || 'none'} in Lao`);
    if (u) { units++; for (const name of UNITS[u]) if (!checkBlank(b, `${a} ${name}`, ctx[i])) fail(tid, q, `own unit ${name} refused`); }
    if (checkBlank(b, `${a} ${wrong}`, ctx[i])) fail(tid, q, `${a} ${wrong} accepted`);
  });
});
if (units < 500) { bad++; console.log(`FAIL only ${units} boxes with a unit were found`); }
// words on the next line, the next box's label and a plural s are not the unit of a box
for (const [tpl, want] of [['{0} cm<br>{1} kg', ['cm', 'kg']], ['Length = {0}<br>m = {1}', ['', '']], ['{0} kip<br>{1} ນາທີ', ['kip', 'min']], ['ຍາວ = {0}<br>m = {1}', ['', '']],
  ['f = {0} &nbsp;&nbsp; g = {1}', ['', '']], ['five {0}s', ['']], ['{0} s', ['s']], ['{0} m³ = {1} L', ['m³', 'l']]]) {
  const got = boxContext({ template: tpl, blanks: [{}, {}] }).map(c => c.unit);
  if (got.join() !== want.join()) { bad++; console.log(`FAIL unit beside the box: ${tpl} gave ${got}`); }
}
// ----- saved progress: opening a solution is not solving, and a reload changes nothing -----
{
  const topic = { id: 'T', practice: 'abcdefghi'.split('').map(id => ({ id, type: 'blanks' })) };
  const is = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.log(`FAIL progress ${what}: ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } };
  resetAll();
  noteShown('T', 'a'); is('reveal only', [topicScore(topic).stars, topicScore(topic).done, getQ('T', 'a').status], [0, 0, 'shown']);
  is('solved after reveal', [noteSolved('T', 'a'), getQ('T', 'a').status, getQ('T', 'a').first, topicScore(topic).stars], [false, 'later', 'shown', 1]);
  noteMiss('T', 'b'); is('one miss', [getQ('T', 'b').status, topicScore(topic).done], ['tried', 1]);
  noteSolved('T', 'b'); is('solved after a miss', getQ('T', 'b').status, 'later');
  is('first try', [noteSolved('T', 'c'), getQ('T', 'c').status], [true, 'first']);
  noteShown('T', 'c'); noteMiss('T', 'c'); is('a first try is kept', [getQ('T', 'c').status, getQ('T', 'c').help], ['first', 'solution']);
  noteMiss('T', 'd', 'nearly'); noteSolved('T', 'd'); is('solved after a simplify nudge', getQ('T', 'd').status, 'later');
  noteShown('T', 'e'); is('score line', scoreLine(topicScore(topic)), '1 on your own · 3 with help · 1 solution opened · 4 left');
  resetAll(); // records saved by the older version of the site
  setQ('T', 'a', { status: 'first', tries: 0 }); setQ('T', 'b', { status: 'later', tries: 1 }); setQ('T', 'c', { status: 'shown', tries: 2 });
  is('old records', scoreLine(topicScore(topic)), '1 on your own · 1 with help · 1 solution opened · 6 left');
  noteSolved('T', 'c'); is('old reveal, then solved', getQ('T', 'c').status, 'later');
  resetAll();
}
// ----- the browser loads one topic at a time: its list of topics is up to date, and each topic arrives whole -----
{
  const { execFileSync } = await import('child_process');
  try { execFileSync(process.execPath, [new URL('./tools/summary.mjs', import.meta.url).pathname, '--check']); } catch (e) { bad++; console.log('FAIL', String(e.stdout || e).trim()); }
}
// ----- typing numbers (js/numbers.js): digits only in a big number, a point or a comma in a decimal -----
{
  const { diagnoseBlank } = await import('./js/marking.js');
  const no = [[20000, '20,000'], [20000, '20.000'], [20000, '20 000'], [20000, '20\u00a0000'], [20, '20.000'], [1250000, '1.250.000'], [1250000, '1,250,000'], [1125, '1,125'], [1125, '1.125'], [1250.5, '1,250.5'], [1250.5, '1.250,5'], [400, '1,200/3'], [-20000, '-20,000']];
  const yes = [[20000, '20000'], [0.5, '0,5'], [0.5, '0.5'], [-0.5, '-0,5'], [0.625, '0,625'], [1.125, '1,125'], [1.125, '1.125'], [1250.5, '1250,5'], [1250.5, '1250.5'], [0.75, '3/4'], [1.75, '1 3/4']];
  for (const [answer, v] of no) if (diagnoseBlank({ answer }, v) !== 'sep') { bad++; console.log('TYPING FAIL', answer, v, 'should ask for digits only'); }
  for (const [answer, v] of yes) if (diagnoseBlank({ answer }, v) !== '') { bad++; console.log('TYPING FAIL', answer, v, 'should be accepted'); }
  for (const [answer, v] of [[25, '2,5'], [625, '0,625'], [125, '12,5'], [7, '20,5']]) if (checkBlank({ answer }, v)) { bad++; console.log('TYPING FAIL', answer, v, 'should be wrong'); }
  for (const [answer, v, ok] of [[[2, 5], '2,5', true], [[2, 500], '2,500', true], [[2026, 2027], '2026 or 2027', true], [[2026, 2027], '2,026 or 2,027', false], [[2026, 2027], '2.026 or 2.027', false]]) if (checkBlank({ kind: 'set', answer }, v) !== ok) { bad++; console.log('TYPING FAIL set', answer, v); }
}
console.log(`${n} questions checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
