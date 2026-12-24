// Pages that grow out of Lao life: Lao digits, boat racing, weaving, the khaen, the Mekong, the railway and a fair share of buffaloes.
// Listed in the grade catalogs next to the topics they practise. Answers are recomputed in tools/verify/laos.py.
import { dataTable } from '../datatable.js?v=20261224d';
import { T, INK, svg } from './p5/draw.js';

const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const RED = '#a83a33', BLUE = '#2f3c78', GOLD = '#ecb13f', GREEN = '#5f9d50', RIVER = '#24707a';
export const wide = px => `style="max-width:${px}px"`;

/* ---------- drawings ---------- */
export function tally(n) {
  let g = '', x = 12;
  for (let k = 0; k < n; k++) { if (k % 5 === 4) { g += `<path d="M${x - 52} 48 L${x - 4} 14" ${S}/>`; x += 16; } else { g += `<path d="M${x} 12 V50" ${S}/>`; x += 13; } }
  return svg(`0 0 ${x + 8} 62`, g, `Tally marks in groups of five: ${n}`, wide(x + 8));
}
export function columns(data, max, step) {
  const H = 150, y = v => 170 - v / max * H, w = 74; let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M44 ${y(v)} H${52 + data.length * w}" stroke="#d8ccb4" stroke-width="1.5"/>${T(38, y(v) + 5, v, { size: 13, anchor: 'end' })}`;
  data.forEach(([n, v, c], i) => { g += `<rect x="${60 + i * w}" y="${y(v)}" width="48" height="${170 - y(v)}" fill="${c}" ${S}/>${T(84 + i * w, 190, n, { size: 13 })}`; });
  return svg(`0 0 ${60 + data.length * w} 200`, g + `<path d="M44 170 H${52 + data.length * w}" ${S}/>`, `Column chart: ${data.map(([n, v]) => `${n} ${v}`).join(', ')}`, wide(420))
    + dataTable(['', 'Number'], data.map(([n, v]) => [n, v]));
}
const LO = '໐໑໒໓໔໕໖໗໘໙';
export const lao = n => String(n).replace(/\d/g, d => LO[d]);
const laoCard = (x, y, d, sub, c = BLUE) => `<rect x="${x}" y="${y}" width="52" height="${sub === '' ? 56 : 78}" rx="4" fill="#fffdf8" ${S}/><text x="${x + 26}" y="${y + 40}" text-anchor="middle" font-family="Noto Sans Lao Looped, Noto Sans Lao, sans-serif" font-size="34" font-weight="700" fill="${c}">${d}</text>${sub === '' ? '' : T(x + 26, y + 69, sub, { size: 19 })}`;
const digitChart = () => svg('0 0 310 184', [...LO].map((d, i) => laoCard(8 + (i % 5) * 60, 8 + Math.floor(i / 5) * 90, d, i, i % 2 ? RED : BLUE)).join(''), 'The ten Lao digits, each with 0 to 9 written under it', wide(400));
const plate = n => svg('0 0 170 84', `<rect x="6" y="6" width="158" height="72" rx="5" fill="${BLUE}" ${S}/><rect x="14" y="14" width="142" height="56" rx="3" fill="none" stroke="#fbefcf" stroke-width="2.5"/><text x="85" y="58" text-anchor="middle" font-family="Noto Sans Lao Looped, Noto Sans Lao, sans-serif" font-size="42" font-weight="700" fill="#fff">${lao(n)}</text>`, 'A house number plate written in Lao digits', wide(200));

// a racing boat from above: `pairs` rows of two paddlers and one steersman (or more) at the back
const boat = (pairs, back = 1, front = 0) => {
  const L = (pairs + back + front) * 24 + 90; let g = `<path d="M6 40 Q40 6 90 8 H${L - 70} Q${L - 20} 10 ${L - 6} 40 Q${L - 20} 70 ${L - 70} 72 H90 Q40 74 6 40Z" fill="#c9713f" ${S}/><path d="M34 40 H${L - 34}" stroke="#8c4a2a" stroke-width="3"/>`;
  let x = 50; const head = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="8.5" fill="${c}" ${S} stroke-width="2"/>`;
  for (let i = 0; i < back; i++, x += 24) g += head(x, 40, GOLD);
  for (let i = 0; i < pairs; i++, x += 24) g += head(x, 26, BLUE) + head(x, 54, BLUE);
  for (let i = 0; i < front; i++, x += 24) g += head(x, 40, RED);
  return svg(`0 0 ${L} 80`, g, `A racing boat from above with ${pairs} rows of two paddlers`, wide(L * 1.2));
};
const oars = cols => svg(`0 0 ${cols.length * 34 + 16} 92`, cols.map((c, i) => c === '?' ? `<rect x="${12 + i * 34}" y="20" width="24" height="52" rx="4" fill="#fff" ${S} stroke-dasharray="5 5"/>${T(24 + i * 34, 53, '?', { size: 22 })}` : `<path d="M${24 + i * 34} 8 V50" ${S} stroke-width="5"/><path d="M${14 + i * 34} 46 q10 -8 20 0 v22 q-10 22 -20 0z" fill="${c}" ${S}/>`).join(''), 'A row of paddles in a colour pattern', wide(cols.length * 40));

// woven cloth: rows of threads, '#' main colour, 'o' accent, '.' ground
const cloth = (rows, { cell = 18, grid = true, label = 'A woven pattern on a thread grid', mirror = false } = {}) => {
  const w = rows[0].length, h = rows.length;
  const col = { '#': '#fbf0d8', o: GOLD, '.': RED, '?': '#e9dcc3' };
  let g = '';
  rows.forEach((r, y) => [...r].forEach((c, x) => { g += `<rect x="${6 + x * cell}" y="${6 + y * cell}" width="${cell}" height="${cell}" fill="${col[c]}" ${grid ? 'stroke="#7d2a26" stroke-width=".8"' : ''}/>`; }));
  if (mirror) g += `<path d="M${6 + w * cell / 2} 0 V${12 + h * cell}" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>`;
  return svg(`0 0 ${w * cell + 12} ${h * cell + 12}`, g + `<rect x="6" y="6" width="${w * cell}" height="${h * cell}" fill="none" ${S}/>`, label, wide(Math.min(480, w * cell * 1.3)));
};
const diamond = k => Array.from({ length: 2 * k - 1 }, (_, y) => Array.from({ length: 2 * k - 1 }, (_, x) => (Math.abs(x - k + 1) + Math.abs(y - k + 1) < k ? '#' : '.')).join(''));
const HEM = ['...#....', '..###...', '.#####..', '..###...', '...#....'];
const HALF = ['#...|', '##..|', '#.#.|', '##..|', '#...|'];

// the khaen, seen from the front: two rows of pipes, one row in front of the other
const khaen = (pairs, labels = false) => {
  let g = ''; const x0 = 40, gap = 24;
  for (let i = 0; i < pairs; i++) { const top = 14 + i * 9; g += `<rect x="${x0 + i * gap + 9}" y="${top}" width="12" height="${220 - top}" rx="3" fill="#d9b06a" ${S} stroke-width="2"/>`; }
  for (let i = 0; i < pairs; i++) { const top = 22 + i * 9; g += `<rect x="${x0 + i * gap}" y="${top}" width="12" height="${226 - top}" rx="3" fill="#efcf8f" ${S} stroke-width="2"/><circle cx="${x0 + i * gap + 6}" cy="128" r="2.4" fill="${INK}"/>`; }
  g += `<path d="M22 150 q-10 20 6 34 h${pairs * gap + 20} q16 -14 6 -34z" fill="#8c4a3a" ${S}/><circle cx="24" cy="167" r="5" fill="${INK}"/>`;
  if (labels) g += T(x0 + pairs * gap / 2, 252, `${pairs} pairs of pipes`, { size: 15 });
  return svg(`0 0 ${x0 + pairs * gap + 34} 262`, g, `A khaen with ${pairs} pairs of bamboo pipes, long ones on the left`, wide(330));
};

// line graph: points [label, value]
const lineGraph = (pts, max, step, { unit = 'm', label = 'Line graph' } = {}) => {
  const w = 58, x = i => 58 + i * w, y = v => 188 - v / max * 160; let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M44 ${y(v)} H${x(pts.length - 1) + 20}" stroke="#d8ccb4" stroke-width="1.5"/>${T(38, y(v) + 5, v, { size: 13, anchor: 'end' })}`;
  g += `<polyline points="${pts.map(([, v], i) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${RIVER}" stroke-width="4" stroke-linejoin="round"/>`;
  pts.forEach(([n, v], i) => { g += `<circle cx="${x(i)}" cy="${y(v)}" r="5.5" fill="${GOLD}" ${S} stroke-width="2"/>${T(x(i), 208, n, { size: 13 })}`; });
  return svg(`0 0 ${x(pts.length - 1) + 30} 216`, g + T(38, 14, unit, { size: 13, anchor: 'end' }), `${label}: ${pts.map(([n, v]) => `${n} ${v}`).join(', ')}`, wide(480))
    + dataTable(['', label], pts);
};
const LEVEL = [['Apr', 1], ['May', 2], ['Jun', 4], ['Jul', 7], ['Aug', 10], ['Sep', 9], ['Oct', 6], ['Nov', 3]];

const STOPS = [['Vientiane', 0], ['Vang Vieng', 123], ['Luang Prabang', 239], ['Muang Xai', 339], ['Boten', 406]];
const railway = () => {
  const x = km => 46 + km * 0.93; let g = `<path d="M${x(0)} 70 H${x(406)}" stroke="${INK}" stroke-width="9"/><path d="M${x(0)} 70 H${x(406)}" stroke="#fbefcf" stroke-width="4" stroke-dasharray="9 7"/>`;
  STOPS.forEach(([n, km], i) => { g += `<circle cx="${x(km)}" cy="70" r="9" fill="${[BLUE, GREEN, RED, GOLD, RIVER][i]}" ${S}/>${T(x(km), i % 2 ? 40 : 104, n, { size: 13 })}${T(x(km), i % 2 ? 24 : 122, `${km} km`, { size: 13, fill: '#5e5870' })}`; });
  return svg('0 0 470 134', g, `The railway with distances from Vientiane: ${STOPS.map(([n, km]) => `${n} ${km} km`).join(', ')}`, wide(560));
};
const timetable = `<table class="tbl"><tr><th>Station</th><th>Distance</th><th>Train D88</th></tr><tr><td>Vientiane</td><td>0 km</td><td>08:00</td></tr><tr><td>Vang Vieng</td><td>123 km</td><td>08:55</td></tr><tr><td>Luang Prabang</td><td>239 km</td><td>09:46</td></tr><tr><td>Muang Xai</td><td>339 km</td><td>10:44</td></tr><tr><td>Boten</td><td>406 km</td><td>11:15</td></tr></table>`;

const herd = groups => { // groups: [count, colour]
  let g = '', i = 0; const per = 9;
  for (const [n, c] of groups) for (let k = 0; k < n; k++, i++) { const x = 8 + (i % per) * 44, y = 12 + Math.floor(i / per) * 44; g += `<path d="M${x + 7} ${y + 18} v12 M${x + 13} ${y + 20} v10 M${x + 21} ${y + 20} v10 M${x + 26} ${y + 18} v12" ${S} stroke-width="3.4"/><path d="M${x + 2} ${y + 8} q-4 6 -1 12" fill="none" ${S} stroke-width="2"/><ellipse cx="${x + 16}" cy="${y + 13}" rx="14" ry="9" fill="${c}" ${S} stroke-width="2"/><path d="M${x + 27} ${y + 5} q-7 -3 -6 -10 M${x + 35} ${y + 5} q7 -3 5 -10" fill="none" ${S} stroke-width="2.4"/><path d="M${x + 25} ${y + 4} h11 l-2 12 q-4 4 -7 0z" fill="${c}" ${S} stroke-width="2"/>`; }
  return svg(`0 0 ${per * 44 + 12} ${Math.ceil(i / per) * 44 + 8}`, g, `${i} buffaloes in rows of nine`, wide(420));
};

/* ===================== Grade 1: Lao digits ===================== */
const p1L5 = {
  id: 'p1L5', keepDigits: true,
  title: 'Maths in Life: Lao Numerals',
  intro: 'Numbers can wear different clothes! We write 5, and in Lao digits it is <b>໕</b>. It is the same number, with the same value. You can see Lao digits on some house signs, calendars, books and banknotes.',
  skills: ['Read Lao digits', 'Tens and ones', 'Same number, two ways'],
  explore: {
    setup: 'Dao is looking for Aunt Noy\'s house. The plate on the gate says <b>໓໕</b>. Which house number is it?',
    art: () => plate(35),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I look at the chart of the ten Lao digits.', art: digitChart },
      { who: 'aisyah', text: '<b>໓</b> is 3 and <b>໕</b> is 5.' },
      { who: 'weiming', text: 'The first digit tells the <b>tens</b>. The second digit tells the <b>ones</b>. It works just like 35.' },
      { who: 'leo', mood: 'teach', text: 'So ໓໕ is 3 tens and 5 ones: <b>35</b>.' },
      { who: 'leo', mood: 'happy', text: 'Some digits look alike: ໒ is 2 but ໔ is 4, and ໓ is 3 but ໖ is 6. Look twice!' },
    ],
  },
  keys: [
    { title: 'Ten digits', text: '໐ ໑ ໒ ໓ ໔ ໕ ໖ ໗ ໘ ໙ are 0 1 2 3 4 5 6 7 8 9.' },
    { title: 'Same places', text: 'Tens come first and ones come next: ໒໔ = 24.' },
    { title: 'Order matters', text: '໒໔ is 24, but ໔໒ is 42.' },
    { title: 'Zero holds a place', text: '໓໐ is 30. Without the ໐ it is only 3.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which one is <b>4</b>?', options: ['໑', '໔', '໗', '໖'], answer: 1, hint: 'Look at the chart: count along from ໐.', solution: ['The digits go ໐ ໑ ໒ ໓ ໔.', 'So 4 is <b>໔</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A calendar shows <b>໑໒</b>. What date is it?', template: 'The {0}th', blanks: [{ answer: 12 }], hint: '໑ is 1 and ໒ is 2.', solution: ['1 ten and 2 ones.', '໑໒ = <b>12</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which house number is <b>bigger</b>: ໒໘ or ໓໑?', options: ['໒໘', '໓໑'], answer: 1, hint: 'Look at the tens first.', solution: ['໒໘ is 28 and ໓໑ is 31.', '3 tens are more than 2 tens, so <b>໓໑</b> is bigger.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Work it out: <b>໕ + ໓</b>. You can type 0–9 or Lao digits.', template: '໕ + ໓ = {0}', blanks: [{ answer: 8 }], hint: '5 + 3.', solution: ['໕ is 5 and ໓ is 3.', '5 + 3 = <b>8</b>, which is ໘.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The houses on one side of a lane go <b>໒໑, ໒໓, ໒໕, ໒໗, …</b> What number comes next?', template: '{0}', blanks: [{ answer: 29 }], hint: '21, 23, 25, 27. They grow by 2.', solution: ['The numbers are 21, 23, 25, 27.', '27 + 2 = <b>29</b>, which is ໒໙.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Anou has the cards <b>໔</b>, <b>໗</b> and <b>໐</b>. What is the <b>biggest</b> two-digit number he can make with two of them?', template: '{0}', blanks: [{ answer: 74 }], hint: 'Put the biggest digit in the tens place.', solution: ['The cards are 4, 7 and 0.', '7 tens and 4 ones: <b>74</b>, which is ໗໔.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mai mixes up two digits. She reads <b>໓໒</b> as 34. How much too big is her number?', template: '{0} too big', blanks: [{ answer: 2 }], hint: 'What is ໒?', solution: ['໒ is 2, so ໓໒ is 32. The digit for 4 is ໔.', '34 − 32 = <b>2</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Seng turns over two cards. They add up to <b>໑໑</b>. One card is <b>໖</b>. What is the other card?', template: '{0}', blanks: [{ answer: 5 }], hint: '6 and how many more make 11?', solution: ['໑໑ is 11 and ໖ is 6.', '11 − 6 = <b>5</b>, which is ໕.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 1, the unit on Lao numerals.<br><b>Watch for:</b> mixing up ໒ (2) and ໔ (4), or ໓ (3) and ໖ (6).<br><b>Tip:</b> look for Lao digits together on banknotes, calendars and signs. The button <b>໑໒໓</b> at the top of the page changes every number on the site to Lao digits.',
};

/* ===================== Grade 2: boat race ===================== */
const p2L6 = {
  id: 'p2L6',
  title: 'Maths in Life: Ready for the Boat Race',
  intro: 'At the end of the rainy season, towns along the rivers hold <b>Boun Suang Heua</b>, the boat racing festival. Long wooden boats fly over the water, and everyone paddles to the same beat. A boat race is full of pairs, rows and patterns!',
  skills: ['Counting in twos', 'Rows and groups', 'Repeating patterns'],
  explore: {
    setup: 'The paddlers sit <b>two by two</b>. One steersman stands at the back. Dao looks at a boat with <b>8 rows</b> of paddlers. How many people are in the boat?',
    art: () => boat(8),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Each row has 2 paddlers. I count in twos: 2, 4, 6, 8, 10, 12, 14, 16.' },
      { who: 'weiming', text: 'That is 8 rows of 2: 8 × 2 = <b>16</b> paddlers.' },
      { who: 'aisyah', text: 'Do not forget the steersman! 16 + 1 = <b>17</b> people.' },
      { who: 'leo', mood: 'teach', text: 'Pairs always make an <b>even</b> number. One more person makes it <b>odd</b>.' },
      { who: 'leo', mood: 'happy', text: 'So if someone says "20 people, sitting in pairs with 1 steersman", we know at once that something is wrong!' },
    ],
  },
  keys: [
    { title: 'Pairs', text: 'Rows of two: number of rows × 2.' },
    { title: 'Even and odd', text: 'Full pairs make an even number. One extra makes it odd.' },
    { title: 'Find the unit', text: 'A pattern repeats one small group again and again.' },
    { title: 'Go backwards', text: 'Take away the steersman first, then share by 2.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A small practice boat has <b>6</b> rows of two paddlers and <b>1</b> steersman. How many people are in it?', art: () => boat(6), template: '{0} people', blanks: [{ answer: 13 }], hint: '6 × 2, then add 1.', solution: ['6 × 2 = 12 paddlers.', '12 + 1 = <b>13</b> people.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'All the paddlers sit in full pairs. Which number of <b>paddlers</b> is possible?', options: ['15', '18', '21'], answer: 1, hint: 'Pairs make an even number.', solution: ['15 and 21 are odd, so one paddler would sit alone.', '<b>18</b> is even: 9 pairs.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'The team paints its paddles in a repeating pattern. What colour is the paddle marked <b>?</b>', art: () => oars([RED, GOLD, GOLD, RED, GOLD, GOLD, RED, GOLD, '?']), options: ['red', 'yellow'], answer: 1, hint: 'The unit is red, yellow, yellow.', solution: ['The unit red, yellow, yellow repeats.', 'After red, yellow comes <b>yellow</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A bigger boat has <b>41</b> people. One is the steersman and the rest paddle in pairs. How many rows of paddlers are there?', template: '{0} rows', blanks: [{ answer: 20 }], hint: 'Take away the steersman first.', solution: ['41 − 1 = 40 paddlers.', '40 ÷ 2 = <b>20</b> rows.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The drummer beats <b>loud, soft, soft, loud, soft, soft, …</b> How many <b>loud</b> beats are there in the first <b>15</b> beats?', template: '{0} loud beats', blanks: [{ answer: 5 }], hint: 'Each group of 3 beats has 1 loud beat.', solution: ['15 ÷ 3 = 5 groups.', '1 loud beat in each group: <b>5</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>8</b> boats race, <b>two at a time</b>. The loser goes out and the winner races again, until one boat is left. How many races are there?', template: '{0} races', blanks: [{ answer: 7 }], hint: 'Each race sends one boat out. How many boats must go out?', solution: ['7 boats must go out, and each race sends out 1.', 'So there are <b>7</b> races: 4, then 2, then 1.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'With the same painting pattern (<b>red, yellow, yellow</b>), a team has <b>20</b> paddles. How many are <b>yellow</b>?', template: '{0} yellow', blanks: [{ answer: 13 }], hint: '20 is 6 groups of 3, and 2 more.', solution: ['6 groups of 3 are 18 paddles, with 6 × 2 = 12 yellow.', 'The last 2 are red, yellow. 12 + 1 = <b>13</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Boat A has <b>5</b> more rows than Boat B. Each row has 2 paddlers, and together the boats have <b>50</b> paddlers. How many rows does Boat A have?', template: '{0} rows', blanks: [{ answer: 15 }], hint: '50 paddlers make how many rows in all?', solution: ['50 ÷ 2 = 25 rows in all.', '25 − 5 = 20, and 20 ÷ 2 = 10 rows in Boat B.', 'Boat A has 10 + 5 = <b>15</b> rows.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 2, multiplication tables; patterns are enrichment.<br><b>Watch for:</b> forgetting the steersman, or halving the number before taking the steersman away.<br><b>Tip:</b> use beans two by two in a paper boat. The numbers of paddlers here are made up; real racing boats come in several sizes.',
};

/* ===================== Grade 3: data ===================== */
const ROAD = [['motorbikes', 24, RED], ['cars', 15, BLUE], ['bicycles', 9, GOLD], ['songthaews', 6, GREEN]];
const p3L5 = {
  id: 'p3L5',
  title: 'Maths in Life: How Many Motorbikes?',
  intro: 'What goes past your school? Guessing is quick, but <b>counting</b> tells you more. Collect the data, put it in a chart, and then ask it questions.',
  skills: ['Tally and table', 'Read a bar chart', 'More likely, less likely'],
  explore: {
    setup: 'Anou and Mai stand <b>behind the school gate</b> in Vientiane for 20 minutes. They make one mark for everything that goes past. For motorbikes the marks look like this. How many motorbikes is that?',
    art: () => tally(24),
    steps: [
      { who: 'chloe', text: 'Every fifth mark goes <b>across</b> the other four. That makes bundles of 5.' },
      { who: 'weiming', mood: 'think', text: '4 bundles are 4 × 5 = 20, and 4 more: <b>24</b> motorbikes.' },
      { who: 'chloe', text: 'We counted 15 cars, 9 bicycles and 6 songthaews too. Now I draw a bar for each one.', art: () => columns(ROAD, 25, 5) },
      { who: 'weiming', text: 'The chart shows it in one look: motorbikes have the longest bar.' },
      { who: 'leo', mood: 'teach', text: 'What will come past next? We cannot be sure. But a motorbike is <b>most likely</b>, because it came past most often.' },
    ],
  },
  keys: [
    { title: 'Bundles of five', text: 'Count the full bundles in fives, then add the marks left over.' },
    { title: 'Read the scale', text: 'Look at what one step on the side of the chart is worth.' },
    { title: 'Compare', text: '"How many more?" means subtract.' },
    { title: 'Likely is not certain', text: 'What happened most often is most likely next time, but it does not have to happen.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Seng counts bicycles in his village in Luang Namtha. How many are there?', art: () => tally(17), template: '{0} bicycles', blanks: [{ answer: 17 }], hint: 'Three bundles of 5, then the rest.', solution: ['3 × 5 = 15.', '15 + 2 = <b>17</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at Anou and Mai\'s chart. How many <b>more</b> motorbikes than cars went past? (24 motorbikes and 15 cars.)', art: () => columns(ROAD, 25, 5), template: '{0} more', blanks: [{ answer: 9 }], hint: '24 − 15.', solution: ['24 − 15 = <b>9</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many went past <b>altogether</b>: 24 motorbikes, 15 cars, 9 bicycles and 6 songthaews?', template: '{0} altogether', blanks: [{ answer: 54 }], hint: 'Make friendly pairs: 24 + 6 and 15 + 9.', solution: ['24 + 6 = 30 and 15 + 9 = 24.', '30 + 24 = <b>54</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There were 24 motorbikes and 6 songthaews. How many <b>times</b> as many motorbikes as songthaews were there?', template: '{0} times', blanks: [{ answer: 4 }], hint: 'How many sixes are in 24?', solution: ['24 ÷ 6 = <b>4</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which one is <b>least likely</b> to come past next?', options: ['a motorbike', 'a bicycle', 'a songthaew', 'a car'], answer: 2, hint: 'Which has the shortest bar?', solution: ['Only 6 songthaews went past, the fewest of all.', 'So <b>a songthaew</b> is least likely. It can still happen!'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Dao says: "The next one is <b>certain</b> to be a motorbike." Is she right?', options: ['Yes, because motorbikes have the longest bar', 'No, it is most likely, but not certain'], answer: 1, hint: 'Did anything else go past?', solution: ['30 of the 54 were not motorbikes.', 'So it is <b>most likely, but not certain</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On a new chart, one step up the side is worth <b>4</b>. The bar for motorbikes is <b>7 and a half</b> steps tall. How many motorbikes is that?', template: '{0} motorbikes', blanks: [{ answer: 30 }], hint: 'Half a step is worth 2.', solution: ['7 steps are 7 × 4 = 28.', 'Half a step is 2. 28 + 2 = <b>30</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In the first 10 minutes, <b>14</b> of the 24 motorbikes went past. In the next 10 minutes, how many <b>fewer</b> motorbikes went past than in the first 10?', template: '{0} fewer', blanks: [{ answer: 4 }], hint: 'First find how many went past in the second 10 minutes.', solution: ['24 − 14 = 10 in the second 10 minutes.', '14 − 10 = <b>4</b> fewer.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 3, bar charts and tables. Chance (likely, certain) is not in the primary books, so it is enrichment.<br><b>Watch for:</b> counting a crossed bundle as 4, and reading each step of the chart as 1.<br><b>Tip:</b> do the count for real, standing behind a fence or at a window with an adult. The numbers here are made up.',
};

/* ===================== Grade 3: weaving ===================== */
const strip = (n, pad = 1) => HEM.map(r => r.repeat(n) + '.'.repeat(pad));
const p3L6 = {
  id: 'p3L6',
  title: 'Maths in Life: Weaving a Sinh Border',
  intro: 'A <b>sinh</b> is the woven skirt worn all over Laos. Its border, the <b>tin sinh</b>, often has rows of diamonds, hooks and zigzags. A weaver must know which threads to lift in every row. That means a lot of counting!',
  skills: ['Repeating units', 'Mirror symmetry', 'Counting square by square'],
  explore: {
    setup: 'Mai\'s aunt plans one diamond on squared paper. Each square is one crossing of threads, and the light squares are the pattern. How many light squares are in this diamond?',
    art: () => cloth(diamond(4)),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I count row by row: 1, 3, 5, 7, 5, 3, 1.' },
      { who: 'arjun', text: 'The top and the bottom match! I add 1 + 3 + 5 = 9 and double it: 18.' },
      { who: 'chloe', text: 'Then I add the middle row: 18 + 7 = <b>25</b> squares.' },
      { who: 'leo', mood: 'teach', text: 'The diamond is <b>symmetric</b>. Fold it along the middle and the two halves match.' },
      { who: 'arjun', text: 'So a weaver can learn half of the rows and then do them in reverse order. Clever!' },
    ],
  },
  keys: [
    { title: 'Row by row', text: 'Count one row at a time and look for a number pattern.' },
    { title: 'Use the mirror', text: 'If the shape is symmetric, count one half and double it. Count the middle row only once.' },
    { title: 'The unit', text: 'A border repeats one unit. Length = number of units × width of one unit.' },
    { title: 'Remainder', text: 'Threads left over at the end are the remainder of a division.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many <b>light</b> squares are in this small diamond?', art: () => cloth(diamond(3), { cell: 24 }), template: '{0} squares', blanks: [{ answer: 13 }], hint: '1 + 3 + 5 + 3 + 1.', solution: ['1 + 3 + 5 + 3 + 1 = <b>13</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'One unit of this border is <b>8</b> threads wide. How many threads wide are <b>6</b> units?', art: () => cloth(strip(4, 0), { cell: 12 }), template: '{0} threads', blanks: [{ answer: 48 }], hint: '6 × 8.', solution: ['6 × 8 = <b>48</b> threads'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'The dotted line is a mirror line. The left half is woven. Which row must be the <b>third</b> row on the right half?', art: () => cloth(HALF.map(r => r.slice(0, 4) + '????'), { cell: 26, mirror: true, label: 'Half a pattern with a mirror line down the middle' }), options: ['light, dark, light, dark', 'dark, light, dark, light', 'light, light, dark, dark'], answer: 1, hint: 'The third row on the left is light, dark, light, dark. Read it backwards.', solution: ['The mirror turns the row round.', 'Light, dark, light, dark becomes <b>dark, light, dark, light</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A border is <b>200</b> threads wide. One unit is <b>8</b> threads. How many units fit exactly?', template: '{0} units', blanks: [{ answer: 25 }], hint: '200 ÷ 8.', solution: ['200 ÷ 8 = <b>25</b> units'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Another cloth is <b>150</b> threads wide. How many units of <b>8</b> threads fit, and how many threads are left over for the edges?', template: '{0} units, {1} threads left', blanks: [{ answer: 18 }, { answer: 6 }], hint: '8 × 18 = 144.', solution: ['150 ÷ 8 = 18 remainder 6.', '<b>18</b> units, <b>6</b> threads left: 3 for each edge.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The weaver uses thread in the order <b>red, red, white, blue</b>, again and again. What colour is the <b>30th</b> thread? Type <b>1</b> for red, <b>2</b> for white or <b>3</b> for blue.', template: '{0}', blanks: [{ answer: 1 }], hint: '30 ÷ 4 = 7 remainder 2.', solution: ['30 ÷ 4 = 7 remainder 2.', 'The 2nd thread of the unit is red: <b>1</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The diamonds grow: rows 1, 3, 1 make <b>5</b> squares, the next makes <b>13</b>, and the next makes <b>25</b>. How many squares does the next diamond have, with a middle row of <b>9</b>?', template: '{0} squares', blanks: [{ answer: 41 }], hint: '1 + 3 + 5 + 7, doubled, and then the middle row.', solution: ['1 + 3 + 5 + 7 = 16, and 16 × 2 = 32.', '32 + 9 = <b>41</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Aunt weaves <b>12</b> cm of border on the first day and <b>3</b> cm more each day than the day before. How many centimetres has she woven after <b>4</b> days?', template: '{0} cm', blanks: [{ answer: 66 }], hint: '12, 15, 18, 21.', solution: ['12 + 15 + 18 + 21', '= 33 + 33 = <b>66</b> cm'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 3, division with remainders. Symmetry itself comes in Grade 5, so that part is an early look.<br><b>Watch for:</b> doubling the middle row, and forgetting that a mirror reverses the order.<br><b>Tip:</b> look at a real sinh together. Find one unit of the border and count how many times it repeats. The patterns on this page are simple ones we drew, not a named traditional design.',
};

/* ===================== Grade 4: the khaen ===================== */
const L3 = {
  id: 'L3',
  title: 'Maths in Life: The Khaen and Its Sixteen Pipes',
  intro: 'The <b>khaen</b> is a mouth organ made of bamboo pipes. Its music is so important to the Lao people that UNESCO put it on its list of the world\'s living heritage in 2017. The pipes stand in <b>two rows</b>, side by side in pairs. Our saola friend is named after it!',
  skills: ['Multiply and divide', 'Doubling', 'Counting pairs without missing any'],
  explore: {
    setup: 'The most common khaen is called the <b>khaen paet</b>, "khaen eight": it has <b>8</b> pairs of pipes. A player often sounds two pipes together. How many different sets of <b>two pipes</b> could be chosen?',
    art: () => khaen(8, true),
    steps: [
      { who: 'arjun', text: '8 pairs of pipes: 8 × 2 = <b>16</b> pipes in all.' },
      { who: 'chloe', mood: 'think', text: 'For the first pipe I have 16 choices. For the second there are 15 left. 16 × 15 = 240.' },
      { who: 'arjun', mood: 'think', text: 'But pipe 1 with pipe 2 is the same as pipe 2 with pipe 1. We counted every set <b>twice</b>!' },
      { who: 'chloe', text: 'So 240 ÷ 2 = <b>120</b> sets of two pipes.' },
      { who: 'leo', mood: 'happy', text: 'And a player may sound three or more pipes at once. No wonder one small khaen can sound like a whole band!' },
    ],
  },
  keys: [
    { title: 'Two rows', text: 'Number of pipes = pairs × 2.' },
    { title: 'Choose two', text: 'With n things there are n × (n − 1) ÷ 2 ways to choose two.' },
    { title: 'Why divide by 2?', text: 'A with B and B with A are the same choice.' },
    { title: 'Up an octave', text: 'A note one <b>octave</b> higher vibrates twice as fast.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A <b>khaen hok</b> ("khaen six") has <b>6</b> pairs of pipes. How many pipes is that?', art: () => khaen(6, true), template: '{0} pipes', blanks: [{ answer: 12 }], hint: '6 × 2.', solution: ['6 × 2 = <b>12</b> pipes'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A maker has <b>200</b> good bamboo pipes. How many khaen with <b>16</b> pipes can he make, and how many pipes are left over?', template: '{0} khaen, {1} pipes left', blanks: [{ answer: 12 }, { answer: 8 }], hint: '16 × 12 = 192.', solution: ['200 ÷ 16 = 12 remainder 8.', '<b>12</b> khaen and <b>8</b> pipes left.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'How many sets of <b>two</b> pipes can be chosen on a khaen with <b>12</b> pipes?', template: '{0} sets', blanks: [{ answer: 66 }], hint: '12 × 11 ÷ 2.', solution: ['12 × 11 = 132.', '132 ÷ 2 = <b>66</b> sets'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'If you must choose <b>one</b> pipe from the front row and <b>one</b> from the back row of a khaen with 8 pairs, how many choices are there?', template: '{0} choices', blanks: [{ answer: 64 }], hint: 'For each of the 8 front pipes there are 8 back pipes.', solution: ['8 × 8 = <b>64</b> choices'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A note vibrates <b>220</b> times a second. How many times a second does the note <b>two octaves</b> higher vibrate?', template: '{0} times', blanks: [{ answer: 880 }], hint: 'Double it, then double again.', solution: ['One octave: 220 × 2 = 440.', 'Two octaves: 440 × 2 = <b>880</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A music teacher in Savannakhet teaches <b>5</b> days a week, <b>45</b> minutes a day. How many <b>hours and minutes</b> is that in one week?', template: '{0} hours {1} minutes', blanks: [{ answer: 3 }, { answer: 45 }], hint: '5 × 45 = 225 minutes.', solution: ['5 × 45 = 225 minutes.', '225 = 3 × 60 + 45, so <b>3</b> hours <b>45</b> minutes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In a workshop there are khaen with <b>14</b> pipes and khaen with <b>16</b> pipes: <b>10</b> khaen and <b>152</b> pipes altogether. How many of them have 16 pipes?', template: '{0} khaen', blanks: [{ answer: 6 }], hint: 'Suppose all 10 had 14 pipes.', solution: ['If all had 14 pipes: 10 × 14 = 140, which is 12 short.', 'Each 16-pipe khaen adds 2. 12 ÷ 2 = <b>6</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'With how many pipes are there exactly <b>28</b> sets of two?', template: '{0} pipes', blanks: [{ answer: 8 }], hint: 'n × (n − 1) = 56.', solution: ['The two next-door numbers with product 56 are 8 and 7.', 'So there are <b>8</b> pipes: 8 × 7 ÷ 2 = 28.'] },
  ],
  adult: '<b>Lao curriculum link:</b> close to Grade 4, division. Choosing pairs is enrichment.<br><b>Background:</b> khaen are named by their number of <i>pairs</i>: hok (6), jet (7), paet (8) and gao (9). Not every set of pipes sounds good together; this page only counts them.<br><b>Watch for:</b> forgetting to divide by 2.<br><b>Tip:</b> listen to a khaen recording together, and try to hear how many notes sound at once.',
};

/* ===================== Grade 4: the Mekong ===================== */
const L4 = {
  id: 'L4',
  title: 'Maths in Life: The Mekong Rises and Falls',
  intro: 'In the dry season you can walk on wide sandbanks in the Mekong. In the rainy season the same place may be metres under water. People who live by the river watch its level every day. Let\'s read the river with a graph!',
  skills: ['Read a line graph', 'Rate of change', 'Make a supposition'],
  explore: {
    setup: 'Dao writes down the water level at a river landing on the 1st day of each month. (These numbers are made up for our puzzle, but the shape of the year is real.) When does the river rise fastest?',
    art: () => lineGraph(LEVEL, 10, 2, { label: 'Water level in metres' }),
    steps: [
      { who: 'aisyah', text: 'Each dot is one month. I read up from the month and across to the metres: April is 1 m and August is 10 m.' },
      { who: 'weiming', mood: 'think', text: 'From April to August it rises 10 − 1 = <b>9 m</b>. That is as tall as a house!' },
      { who: 'aisyah', text: 'Now I look for the steepest line. From June to July it rises 7 − 4 = 3 m. From July to August it also rises 10 − 7 = 3 m.' },
      { who: 'weiming', text: 'So it rises fastest <b>from June to August</b>, in the heavy rains.' },
      { who: 'leo', mood: 'teach', text: 'A line going up means rising. A line going down means falling. The <b>steeper</b> the line, the <b>faster</b> the change.' },
    ],
  },
  keys: [
    { title: 'Up, down, flat', text: 'Up means more, down means less, flat means no change.' },
    { title: 'Steep means fast', text: 'Compare how much each part of the line goes up or down.' },
    { title: 'Rate', text: 'Change in one day = total change ÷ number of days.' },
    { title: 'Suppose…', text: 'If there are two kinds of day, suppose every day was the same kind. Then put the difference right.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use Dao\'s graph. How many metres does the level fall from <b>August</b> to <b>November</b>?', art: () => lineGraph(LEVEL, 10, 2, { label: 'Water level in metres' }), template: '{0} m', blanks: [{ answer: 7 }], hint: 'August is 10 m. November is 3 m.', solution: ['10 − 3 = <b>7</b> m'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In which months of the graph is the level <b>above 6 m</b>?', options: ['July, August, September', 'June, July, August', 'August, September, October'], answer: 0, hint: 'October is exactly 6 m.', solution: ['July 7 m, August 10 m and September 9 m are above 6 m.', 'October is exactly 6 m, so it is not <b>above</b> 6 m.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In one rainy week the river rises <b>20 cm</b> a day. The level is <b>4 m</b> now. After how many days is it <b>5 m</b>?', template: '{0} days', blanks: [{ answer: 5 }], hint: '5 m − 4 m = 100 cm.', solution: ['It must rise 100 cm.', '100 ÷ 20 = <b>5</b> days'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The level falls from <b>9 m</b> to <b>6 m</b> in <b>30</b> days, by the same amount each day. How many <b>centimetres</b> does it fall each day?', template: '{0} cm', blanks: [{ answer: 10 }], hint: '3 m = 300 cm.', solution: ['9 m − 6 m = 3 m = 300 cm.', '300 ÷ 30 = <b>10</b> cm'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A landing has steps <b>25 cm</b> high. In the dry season you can see <b>32</b> steps above the water. When the river rises by <b>5 m</b>, how many of these steps can you still see?', template: '{0} steps', blanks: [{ answer: 12 }], hint: 'How many 25 cm steps make 5 m?', solution: ['500 ÷ 25 = 20 steps go under water.', '32 − 20 = <b>12</b> steps'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'On a rainy day the level goes <b>up 30 cm</b>. On a dry day it goes <b>down 10 cm</b>. After <b>10</b> days it is <b>140 cm</b> higher. How many of the days were rainy?', template: '{0} rainy days', blanks: [{ answer: 6, unit: 'days' }], hint: 'Suppose all 10 days were rainy: 300 cm higher.', solution: ['If all were rainy it would be 300 cm higher. That is 160 cm too much.', 'Each dry day instead of a rainy one makes 30 + 10 = 40 cm less. 160 ÷ 40 = 4 dry days.', '10 − 4 = <b>6</b> rainy days. Check: 6 × 30 − 4 × 10 = 140 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A floating leaf goes <b>6 km</b> in <b>2</b> hours on the current. A boat that does <b>15 km/h</b> in still water goes <b>down</b> the river for <b>2</b> hours. How far does it go?', template: '{0} km', blanks: [{ answer: 36 }], hint: 'The leaf shows the speed of the current.', solution: ['The current: 6 ÷ 2 = 3 km/h.', 'Downstream: 15 + 3 = 18 km/h. In 2 hours: 18 × 2 = <b>36</b> km'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Seng says: "The line goes down from August, so there is <b>no water</b> left in November." What is wrong?', options: ['The line should go up', 'Going down means less water than before, not zero: it is still 3 m', 'The graph has too many months'], answer: 1, hint: 'Read the level in November.', solution: ['In November the graph shows 3 m.', 'Falling is not the same as empty. <b>It is still 3 m.</b>'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 4, line graphs. The supposition question is enrichment.<br><b>Watch for:</b> reading "going down" as "zero", and mixing metres and centimetres.<br><b>Tip:</b> measure something for a week (rainwater in a jar, the height of a plant) and draw the line graph together. <b>Safety:</b> never go near a river in flood to measure it.',
};

/* ===================== Grade 5: the railway ===================== */
const p5L4 = {
  id: 'p5L4',
  title: 'Maths in Life: Riding the Lao–China Railway',
  intro: 'Since December 2021, trains have run through the mountains from <b>Vientiane</b> to <b>Boten</b> on the border with China. A timetable looks like a dull list of numbers, but it can tell you how fast you are travelling!',
  skills: ['Read a timetable', 'Time, distance, speed', 'Average speed'],
  explore: {
    setup: `The friends will ride train D88 from Vientiane. How fast is it on the way to Vang Vieng?<br>${timetable}<small>Times from a published timetable for 2027. Times change, so check before a real trip.</small>`,
    art: railway,
    steps: [
      { who: 'weiming', text: 'The train leaves at 08:00 and reaches Vang Vieng at 08:55. That takes <b>55 minutes</b>.' },
      { who: 'aisyah', mood: 'think', text: '123 km in 55 minutes. For one minute I divide: 123 ÷ 55 ≈ 2.236 km.' },
      { who: 'weiming', text: 'An hour has 60 minutes: 2.236 × 60 ≈ <b>134 km/h</b>.' },
      { who: 'leo', mood: 'teach', text: 'That is the <b>average</b> speed. The train starts slowly, goes faster than that in the middle, and slows down to stop.' },
      { who: 'aisyah', text: 'Without a calculator I can check: 55 minutes is nearly an hour, so the speed must be a bit more than 123 km/h. 134 makes sense!' },
    ],
  },
  keys: [
    { title: 'Speed', text: 'Speed = distance ÷ time. Turn the minutes into hours first, or find the distance in 1 minute and multiply by 60.' },
    { title: 'Between two stations', text: 'Subtract their distances from Vientiane.' },
    { title: 'Time sums', text: 'An hour has 60 minutes. From 09:46 to 10:44: go up to 10:00, then on to 10:44.' },
    { title: 'Average', text: 'Average speed of a whole trip = total distance ÷ total time, stops included.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How far is it by rail from <b>Vang Vieng</b> (123 km from Vientiane) to <b>Luang Prabang</b> (239 km from Vientiane)?', art: railway, template: '{0} km', blanks: [{ answer: 116 }], hint: 'Subtract.', solution: ['239 − 123 = <b>116</b> km'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Train D88 leaves Vientiane at <b>08:00</b> and reaches Boten at <b>11:15</b>. How long is the trip?', template: '{0} hours {1} minutes', blanks: [{ answer: 3 }, { answer: 15 }], hint: 'From 08:00 to 11:00, and then 15 minutes.', solution: ['08:00 to 11:00 is 3 hours, and 15 minutes more: <b>3</b> hours <b>15</b> minutes.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'How many minutes are there between the times for <b>Luang Prabang</b> (09:46) and <b>Muang Xai</b> (10:44)?', template: '{0} minutes', blanks: [{ answer: 58 }], hint: '14 minutes to 10:00.', solution: ['09:46 to 10:00 is 14 minutes, and 10:00 to 10:44 is 44 minutes.', '14 + 44 = <b>58</b> minutes'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Imagine a train that covers the <b>240 km</b> from Vientiane to near Luang Prabang in <b>1 hour 36 minutes</b>. What is its average speed?', template: '{0} km/h', blanks: [{ answer: 150 }], hint: '1 hour 36 minutes = 1.6 hours.', solution: ['36 minutes = 36 ÷ 60 = 0.6 hours, so the time is 1.6 hours.', '240 ÷ 1.6 = <b>150</b> km/h'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A slower train runs at an average of <b>80 km/h</b>. How many <b>minutes</b> does it take for <b>60 km</b>?', template: '{0} minutes', blanks: [{ answer: 45 }], hint: '60 ÷ 80 of an hour.', solution: ['60 ÷ 80 = 0.75 hours.', '0.75 × 60 = <b>45</b> minutes'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two adults and three children ride together. An adult ticket costs <b>200,000 kip</b>, and in this puzzle a child pays <b>half</b>. How much do they pay altogether?', template: '{0} kip', blanks: [{ answer: 700000 }], hint: 'Three children pay 3 × 100,000 kip.', solution: ['Adults: 2 × 200,000 = 400,000 kip.', 'Children: 3 × 100,000 = 300,000 kip. Together <b>700,000</b> kip.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Imagine that the whole line had two tracks. One train leaves Vientiane at 120 km/h, and at the same time another leaves Boten at 83 km/h. The line is <b>406 km</b> long. After how many hours do they pass each other?', template: '{0} hours', blanks: [{ answer: 2 }], hint: 'Together they cover 120 + 83 km each hour.', solution: ['120 + 83 = 203 km each hour.', '406 ÷ 203 = <b>2</b> hours'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A train goes <b>120 km</b> at <b>120 km/h</b>, and then another <b>120 km</b> at <b>60 km/h</b>. What is the average speed for the whole trip?', template: '{0} km/h', blanks: [{ answer: 80 }], hint: 'It is not 90. Find the total time.', solution: ['The times are 1 hour and 2 hours: 3 hours for 240 km.', '240 ÷ 3 = <b>80</b> km/h', 'It is less than 90 because the train spends more time going slowly.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 5, speed and average.<br><b>Background:</b> the distances are rail distances from Vientiane. The timetable times are departures at the stations on the way, so a short stop is included. Ticket prices here are made up.<br><b>Watch for:</b> writing 1 hour 36 minutes as 1.36 hours, and averaging two speeds by adding and halving.<br><b>Tip:</b> on any trip, note the time at two places whose distance you know, and work out your average speed.',
};

/* ===================== Grade 5: seventeen buffaloes ===================== */
const p5S5 = {
  id: 'p5S5',
  title: 'Maths Story: Grandpa\'s Seventeen Buffaloes',
  intro: 'This is an old puzzle that people tell in many countries, often with camels. In our version, Grandpa Bounmy in Champasak wants to share his <b>17 buffaloes</b>. It looks impossible. Then a kind neighbour walks in with one more!',
  skills: ['Fractions of a number', 'Adding fractions', 'Checking if a story makes sense'],
  explore: {
    setup: 'Grandpa says: "My eldest gets <b>[[f:1/2]]</b> of the buffaloes, the second gets <b>[[f:1/3]]</b> and the youngest gets <b>[[f:1/9]]</b>. And nobody may hurt a buffalo!" But 17 cannot be halved. What can the family do?',
    art: () => herd([[17, '#8a96a3']]),
    steps: [
      { who: 'arjun', mood: 'think', text: '17 ÷ 2, 17 ÷ 3 and 17 ÷ 9 all leave a remainder. Nobody can get a whole number of buffaloes!' },
      { who: 'chloe', text: 'Aunt Noy next door says: "Borrow mine." Now there are <b>18</b>. Half of 18 is 9, a third is 6 and a ninth is 2.' },
      { who: 'arjun', text: '9 + 6 + 2 = <b>17</b>! One buffalo is left, and it goes back to Aunt Noy next door.', art: () => herd([[9, RED], [6, BLUE], [2, GOLD], [1, '#e9dcc3']]) },
      { who: 'chloe', mood: 'think', text: 'Is that magic? Let\'s add the fractions: [[f:9/18]] + [[f:6/18]] + [[f:2/18]] = [[f:17/18]]. That is <b>not</b> a whole!' },
      { who: 'leo', mood: 'teach', text: 'That is the secret. Grandpa\'s fractions never added up to 1. [[f:1/18]] of 18 is left to give back. And 2, 3 and 9 all go into <b>18</b> exactly, so every share is a whole number of buffaloes.' },
    ],
  },
  keys: [
    { title: 'Add the fractions first', text: 'If they add up to less than 1, something is left over.' },
    { title: 'Common denominator', text: 'The common denominator (here 18) tells you which number shares out easily.' },
    { title: 'When does it work?', text: 'After borrowing 1, check two things. <b>Each share</b> must be a whole number. And <b>all the shares together</b> must use exactly the number you started with, so that 1 is left to give back.' },
    { title: 'Everyone gains', text: 'Half of 17 is 8.5, but the eldest gets 9. Everybody gets a little more than Grandpa said.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out [[f:1/2]] of 18, [[f:1/3]] of 18 and [[f:1/9]] of 18.', template: '{0}, {1}, {2}', blanks: [{ answer: 9 }, { answer: 6 }, { answer: 2 }], hint: '18 ÷ 2, 18 ÷ 3, 18 ÷ 9.', solution: ['<b>9</b>, <b>6</b> and <b>2</b>. Together 17.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Add up: [[f:1/2]] + [[f:1/4]] + [[f:1/8]].', template: '{f:0,1}', blanks: [{ answer: 7 }, { answer: 8 }], hint: 'Change them all to eighths.', solution: ['[[f:4/8]] + [[f:2/8]] + [[f:1/8]] = [[f:7/8]]'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Three friends share <b>7</b> ducks: [[f:1/2]], [[f:1/4]] and [[f:1/8]]. They borrow <b>1</b> duck first. How many ducks does each one get?', template: '{0}, {1}, {2}', blanks: [{ answer: 4 }, { answer: 2 }, { answer: 1 }], hint: 'Now there are 8 ducks.', solution: ['[[f:1/2]] of 8 = <b>4</b>, [[f:1/4]] of 8 = <b>2</b>, [[f:1/8]] of 8 = <b>1</b>.', '4 + 2 + 1 = 7, and the borrowed duck goes back.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>11</b> bamboo baskets are shared as [[f:1/2]], [[f:1/4]] and [[f:1/6]]. Borrow 1. How many baskets are in the three shares?', template: '{0}, {1}, {2}', blanks: [{ answer: 6 }, { answer: 3 }, { answer: 2 }], hint: 'Share out 12.', solution: ['[[f:1/2]] of 12 = <b>6</b>, [[f:1/4]] of 12 = <b>3</b>, [[f:1/6]] of 12 = <b>2</b>.', '6 + 3 + 2 = 11 ✓'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Someone wants to share <b>11</b> goats as [[f:1/2]], [[f:1/3]] and [[f:1/6]], and borrows 1 goat. Can the borrowed goat go back?', options: ['Yes, 1 goat is left', 'No, the shares use up all 12 goats'], answer: 1, hint: 'Add 6 + 4 + 2.', solution: ['The shares of 12 are 6, 4 and 2: 12 goats.', '[[f:1/2]] + [[f:1/3]] + [[f:1/6]] = 1, so <b>nothing is left over</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'With 17 buffaloes, [[f:1/2]] is really 8.5. The eldest gets 9. How much <b>more</b> than [[f:1/2]] of 17 is that? Write a decimal or a fraction.', template: '{0} more', blanks: [{ answer: 0.5 }], hint: '9 − 8.5.', solution: ['9 − 8.5 = <b>0.5</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>19</b> hens are shared as [[f:1/2]], [[f:1/4]] and [[f:1/a]]. After borrowing 1 hen everything works, and the hen goes back. What number is <b>a</b>?', template: 'a = {0}', blanks: [{ answer: 5 }], hint: 'Share out 20. The first two get 10 and 5.', solution: ['[[f:1/2]] of 20 = 10 and [[f:1/4]] of 20 = 5. 19 − 15 = 4 are left for the third.', '4 is [[f:1/5]] of 20, so a = <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A family shares its buffaloes as [[f:1/2]], [[f:1/3]] and [[f:1/8]]. Borrowing <b>1</b> buffalo works perfectly. How many buffaloes did they have?', template: '{0} buffaloes', blanks: [{ answer: 23 }], hint: 'Add the three fractions with the common denominator 24.', solution: ['[[f:12/24]] + [[f:8/24]] + [[f:3/24]] = [[f:23/24]]', 'So they had <b>23</b> buffaloes and borrowed 1 to make 24.', 'Check the shares: 24 ÷ 2 = 12, 24 ÷ 3 = 8 and 24 ÷ 8 = 3. All are whole numbers, and 12 + 8 + 3 = 23 ✓'] },
    { id: 'i', level: 3, type: 'mcq', prompt: '<b>5</b> ducks are to be shared as [[f:1/2]], [[f:1/4]] and [[f:1/12]]. The fractions add up to [[f:5/6]]. The family borrows <b>1</b> duck to make 6. Does the trick work?', options: ['Yes, the shares add up to 5 and 1 duck goes back', 'No, two of the shares are not whole ducks', 'No, the shares use up all 6 ducks'], answer: 1, hint: 'Work out each share of 6 before you add them.', solution: ['[[f:1/2]] of 6 = 3, but [[f:1/4]] of 6 = 1.5 and [[f:1/12]] of 6 = 0.5.', '3 + 1.5 + 0.5 = 5, so the total looks right. But nobody can take half a live duck!', 'So <b>two of the shares are not whole ducks</b>, and the trick does not work.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 4 (adding fractions) and Grade 5 (multiplying fractions); the story is enrichment.<br><b>Background:</b> this is a well-known puzzle told in many countries. It is not a Lao folk tale; we only moved it to Champasak.<br><b>Watch for:</b> thinking the borrowed buffalo is magic. Ask: "What do the fractions add up to?" The sum alone is not enough: 5 animals shared as 1/2, 1/4 and 1/12 also add up to 5/6, but the shares of 6 are 3, 1½ and ½. With each fraction in its simplest form, every denominator must divide the new total.<br><b>Talk about:</b> nobody gets exactly the fraction of 17 that Grandpa named. Everyone gets a little more, so the family should agree to the plan first.<br><b>Tip:</b> act it out with 17 beans and one borrowed bean.',
};

export default { p1L5, p2L6, p3L5, p3L6, L3, L4, p5L4, p5S5 };
