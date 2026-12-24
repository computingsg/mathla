// Data and chance, one page each for Grades 1, 2, 4, 5 and 6. The Grade 3 page is p3L5 in laos.js.
// All survey numbers are made up for the lessons. Answers are recomputed in tools/verify/data_chance.py.
import { dataTable } from '../datatable.js?v=20261224e';
import { T, INK, svg } from './p5/draw.js';
import { tally, columns, wide } from './laos.js?v=20261224e';

const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- drawings ---------- */
const ICON = {
  mango: `<path d="M-11 3 C-12 -9 2 -14 10 -7 C15 2 6 13 -3 12 C-8 11 -11 8 -11 3 Z" fill="#ecb13f" ${S2}/>`,
  guava: `<circle r="11" fill="#a8d86a" ${S2}/><path d="M-3 -10 l3 4 l3 -4" fill="none" ${S2}/>`,
  rambutan: `<path d="M0 -10 V-15" ${S2}/><path d="M8.0 0.0 L12.3 2.2 M7.5 2.7 L10.8 6.3 M6.1 5.1 L8.0 9.6 M4.0 6.9 L4.2 11.8 M1.4 7.9 L-0.1 12.5 M-1.4 7.9 L-4.3 11.7 M-4.0 6.9 L-8.1 9.5 M-6.1 5.1 L-10.9 6.2 M-7.5 2.7 L-12.3 2.1 M-8.0 0.0 L-12.3 -2.2 M-7.5 -2.7 L-10.8 -6.3 M-6.1 -5.1 L-8.0 -9.6 M-4.0 -6.9 L-4.2 -11.8 M-1.4 -7.9 L0.1 -12.5 M1.4 -7.9 L4.3 -11.7 M4.0 -6.9 L8.1 -9.5 M6.1 -5.1 L10.9 -6.2 M7.5 -2.7 L12.3 -2.1" fill="none" stroke="#b5301f" stroke-width="2" stroke-linecap="round"/><circle r="9" fill="#e2574c" ${S2}/><path d="M-4 -3 l1 2 M2 -4 l1 2 M-2 3 l1 2 M4 2 l1 2" fill="none" stroke="#f7c873" stroke-width="2" stroke-linecap="round"/>`,
  lime: `<circle r="8" fill="#5f9d50" ${S2}/>`,
  sun: `<circle r="8" fill="#ecb13f" ${S2}/><path d="M0 -13 V-11 M0 11 V13 M-13 0 H-11 M11 0 H13 M-9 -9 l1 1 M8 8 l1 1 M-9 9 l1 -1 M8 -8 l1 -1" ${S2}/>`,
  cloud: `<path d="M-10 8 A6 6 0 0 1 -9 -3 A8 8 0 0 1 6 -6 A7 7 0 0 1 9 8 Z" fill="#dbe4ee" ${S2}/>`,
  rain: `<path d="M-10 2 A6 6 0 0 1 -8 -7 A8 8 0 0 1 6 -9 A6 6 0 0 1 10 2 Z" fill="#9db4cc" ${S2}/><path d="M-6 6 l-2 6 M1 6 l-2 6 M8 6 l-2 6" stroke="#2f7fd6" stroke-width="3" stroke-linecap="round"/>`,
};
// Picture chart. rows: [name, icon, how many pictures]. key: the line under the chart, e.g. "1 picture = 2 days".
function pictures(rows, key) {
  const n = Math.max(...rows.map(r => r[2])), W = Math.max(130 + n * 32, 260);
  const g = rows.map(([name, icon, k], r) => `<g transform="translate(0 ${24 + r * 36})">${T(100, 6, name, { size: 15, anchor: 'end' })}${Array.from({ length: k }, (_, i) => `<g transform="translate(${126 + i * 32} 0)">${ICON[icon]}</g>`).join('')}</g>`).join('')
    + (key ? `<path d="M20 ${8 + rows.length * 36} H${W - 12}" stroke="#c9d2de" stroke-width="2"/>${T(114, 36 + rows.length * 36, key, { size: 15, anchor: 'start' })}` : '');
  return svg(`0 0 ${W} ${rows.length * 36 + (key ? 54 : 10)}`, g, `Picture chart: ${rows.map(([name, , k]) => `${name} ${k}`).join(', ')} pictures`, wide(W))
    + (key ? dataTable(['', 'Pictures'], rows.map(([name, , k]) => [name, k]), key) : ''); // with no key, counting the pictures is the question
}
// Pie chart with a legend. parts: [name, percent, colour, text shown in the sector].
function pie(parts) {
  let at = 0, g = '';
  const pt = (p, r) => { const t = p / 100 * 2 * Math.PI - Math.PI / 2; return `${(120 + r * Math.cos(t)).toFixed(1)} ${(120 + r * Math.sin(t)).toFixed(1)}`; };
  for (const [, v, c] of parts) { g += `<path d="M120 120 L${pt(at, 105)} A105 105 0 ${v > 50 ? 1 : 0} 1 ${pt(at + v, 105)} Z" fill="${c}" ${S}/>`; at += v; }
  at = 0;
  parts.forEach(([name, v, c, show = `${v}%`], i) => {
    const [x, y] = pt(at + v / 2, v < 8 ? 84 : 68).split(' ').map(Number); at += v;
    g += T(x, y + 6, show, { size: v < 8 ? 14 : 18 }) + `<rect x="250" y="${50 + i * 36}" width="22" height="22" rx="5" fill="${c}" ${S2}/>${T(282, 67 + i * 36, name, { size: 15, anchor: 'start' })}`;
  });
  return svg('0 0 400 240', g, `Pie chart: ${parts.map(([name, v, , show = `${v}%`]) => `${name} ${show}`).join(', ')}`, wide(420))
    + dataTable(['', 'Share'], parts.map(([name, v, , show = `${v}%`]) => [name, show]));
}
// Double column chart: two columns side by side for each round.
function doubles(rows, names, colors, max, step) {
  const y = v => 180 - v / max * 150, w = 78; let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M40 ${y(v)} H${50 + rows.length * w}" stroke="#c9d2de" stroke-width="1.5"/>${T(34, y(v) + 5, v, { size: 13, anchor: 'end' })}`;
  rows.forEach(([a, b], i) => {
    [a, b].forEach((v, k) => { const x = 56 + i * w + k * 27; g += `<rect x="${x}" y="${y(v)}" width="27" height="${180 - y(v)}" fill="${colors[k]}" ${S2}/>${T(x + 13.5, y(v) - 5, v, { size: 12 })}`; });
    g += T(83 + i * w, 199, `Round ${i + 1}`, { size: 13 });
  });
  names.forEach((n, k) => { g += `<rect x="${90 + k * 110}" y="214" width="16" height="16" rx="4" fill="${colors[k]}" ${S2}/>${T(112 + k * 110, 227, n, { size: 14, anchor: 'start' })}`; });
  return svg(`0 0 ${60 + rows.length * w} 238`, g + `<path d="M40 180 H${50 + rows.length * w}" ${S}/>`, `Double column chart of hits: ${rows.map(([a, b], i) => `round ${i + 1}, ${names[0]} ${a}, ${names[1]} ${b}`).join('; ')}`, wide(440))
    + dataTable(['', ...names], rows.map((r, i) => [`Round ${i + 1}`, ...r]));
}
// Results of rolling a dice: a small two-row table.
function diceTable(ns) {
  const w = 52, x0 = 92;
  const cell = (x, y, ww, t, fill) => `<rect x="${x}" y="${y}" width="${ww}" height="38" fill="${fill}" ${S2}/>${T(x + ww / 2, y + 25, t, { size: 16 })}`;
  const g = cell(4, 4, x0 - 4, 'Number', '#ffe9b3') + cell(4, 42, x0 - 4, 'Times', '#ffe9b3') + ns.map((n, i) => cell(x0 + i * w, 4, w, i + 1, '#fff3d6') + cell(x0 + i * w, 42, w, n, '#fff')).join('');
  return svg(`0 0 ${x0 + 6 * w + 4} 84`, g, `Dice results: ${ns.map((n, i) => `${i + 1} came up ${n} times`).join(', ')}`, wide(420));
}

/* ---------- Grade 1 · Sorting fruit ---------- */
const FRUIT = [['mangoes', 'mango', 6], ['guavas', 'guava', 4], ['rambutans', 'rambutan', 3], ['limes', 'lime', 7]];
const p1L6 = {
  id: 'p1L6',
  title: 'Maths in Life: Sorting Fruit from the Market',
  intro: 'Dao and her mother come home from Dao Heuang market in Pakse with a full basket. How many of each fruit are there? A jumble is hard to count. <b>Sort</b> first, then <b>count</b>, and line everything up so that you can <b>compare</b>.',
  skills: ['Sort into groups', 'Count with marks', 'Compare rows'],
  explore: {
    setup: 'Dao tips the basket onto the mat. The fruit rolls everywhere! Her little brother asks, "Which fruit do we have the most of?" How can they find out quickly?',
    art: () => pictures(FRUIT),
    steps: [
      { who: 'aisyah', text: 'First I <b>sort</b>. Mangoes go with mangoes, and limes go with limes.' },
      { who: 'aisyah', text: 'Then I put each kind in a <b>straight row</b>, starting from the same line.' },
      { who: 'leo', mood: 'teach', text: 'Now just look! The <b>longest</b> row has the most: <b>7 limes</b>. The <b>shortest</b> row has the fewest: <b>3 rambutans</b>.' },
      { who: 'weiming', mood: 'happy', text: 'And altogether: 6 + 4 = 10 and 3 + 7 = 10. That makes <b>20</b> pieces of fruit!' },
    ],
  },
  keys: [
    { title: 'Sort first', text: 'Put things that are the same together.' },
    { title: 'Line up', text: 'Start every row at the same line.' },
    { title: 'Compare', text: 'The longest row has the most.' },
    { title: 'Tally', text: 'One mark for each thing. Cross every 5th mark.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mai collects the duck eggs and makes one mark for each egg. How many eggs are there?', art: tally(12),
      template: '{0} eggs', blanks: [{ answer: 12 }], hint: 'Each bundle is 5.', solution: ['2 bundles of 5 make 10, and 2 more.', '10 + 2 = <b>12</b> eggs.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Look at the rows. Which fruit does Dao have the <b>fewest</b> of?', art: pictures(FRUIT),
      options: ['guavas', 'rambutans', 'mangoes'], answer: 1, hint: 'Find the shortest row.', solution: ['Guavas: 4. Rambutans: 3. Mangoes: 6.', 'The shortest row is <b>rambutans</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>more</b> limes than guavas are there?', art: pictures(FRUIT),
      template: '{0} more', blanks: [{ answer: 3 }], hint: 'Match one lime with one guava. How many limes are left over?', solution: ['7 limes and 4 guavas.', '7 − 4 = <b>3</b> more.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Dao\'s mother makes mango salad with <b>2 limes</b> and <b>1 mango</b>. How many pieces of fruit are left from the <b>20</b>?',
      template: '{0} pieces', blanks: [{ answer: 17 }], hint: 'How many pieces did she use altogether?', solution: ['She used 2 + 1 = 3 pieces.', '20 − 3 = <b>17</b> pieces.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A basket has <b>only guavas</b> in it. Dao closes her eyes and takes one piece of fruit. What does she get?',
      options: ['a mango', 'a guava', 'We cannot know.'], answer: 1, hint: 'What is in the basket?', solution: ['Every piece of fruit in the basket is a guava.', 'So she is <b>certain</b> to get <b>a guava</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'There are <b>9</b> hats by the door of the stilt house. <b>5</b> are bamboo sun hats (<i>kup</i>). The others are caps. <b>2</b> of the caps are red. How many caps are <b>not</b> red?',
      template: '{0} caps', blanks: [{ answer: 2 }], hint: 'Sort the hats first: how many are caps?', solution: ['Caps: 9 − 5 = 4.', 'Not red: 4 − 2 = <b>2</b> caps.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Seng helps his aunt, who sews shirts. He sorts <b>10</b> buttons. <b>6</b> are round and the others are square. <b>7</b> are blue and the others are white. All the <b>square</b> buttons are blue. How many <b>round</b> buttons are blue?',
      template: '{0} buttons', blanks: [{ answer: 3 }], hint: 'How many square buttons are there? They are all blue.', solution: ['Square: 10 − 6 = 4, and all 4 are blue.', 'Round and blue: 7 − 4 = <b>3</b> buttons.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Dao fills a basket for Grandma Kham with <b>12</b> pieces of fruit: mangoes, guavas and limes. There are <b>5</b> mangoes. There is <b>1 more</b> guava than limes. How many guavas and how many limes are there?',
      template: 'guavas {0}, limes {1}', blanks: [{ answer: 4 }, { answer: 3 }], hint: 'Take away the mangoes. Then share what is left into two parts, one bigger by 1.', solution: ['Guavas and limes: 12 − 5 = 7.', '7 = 4 + 3, so there are <b>4</b> guavas and <b>3</b> limes.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 1, Unit 1 (comparing amounts), and counting and adding within 20. Showing data starts in <b>Grade 2</b>, Unit 1, so this page is a gentle first step. The last two questions are enrichment.<br><b>Try it:</b> sort real things at home, such as fruit, spoons or socks, and line them up in rows.<br><b>Tip:</b> ask "How else could we sort these?" By colour, by size and by kind are all good answers.',
};

/* ---------- Grade 2 · Weather in Pakse ---------- */
const PAKSE = [['sunny', 'sun', 4], ['cloudy', 'cloud', 3], ['rainy', 'rain', 8]];
const VIENTIANE = [['sunny', 'sun', 5], ['cloudy', 'cloud', 6], ['rainy', 'rain', 4]];
const p2L7 = {
  id: 'p2L7',
  title: 'Maths in Life: Rain or Shine in Pakse?',
  intro: 'In Pakse, the rainy season lasts from about May to October. Does it rain <b>every</b> day, or does it only feel that way? Write down the weather each day, and you will have <b>data</b>. A <b>picture chart</b> shows it at a glance.',
  skills: ['Read a picture chart', 'Use the key', 'Certain, possible, impossible'],
  explore: {
    setup: 'Dao lives in Pakse. She draws the weather every day in September, which has <b>30</b> days. Then she makes a picture chart for her friends. One picture stands for <b>2 days</b>.',
    art: () => pictures(PAKSE, '1 picture = 2 days'),
    steps: [
      { who: 'aisyah', text: 'I read the <b>key</b> first. One picture is 2 days, so I count in twos.' },
      { who: 'weiming', text: 'Rainy: 8 pictures. 2 × 8 = <b>16</b> days. Sunny: 2 × 4 = 8 days. Cloudy: 2 × 3 = 6 days.' },
      { who: 'leo', mood: 'teach', text: 'Check: 16 + 8 + 6 = <b>30</b>. That is every day in September!' },
      { who: 'chloe', mood: 'think', text: 'So will it rain tomorrow? It is <b>possible</b>, but it is <b>not certain</b>. There were dry days too.' },
    ],
  },
  keys: [
    { title: 'Read the key', text: 'One picture can stand for 2, 5 or 10.' },
    { title: 'Check the total', text: 'Add the rows. Do you have all the days?' },
    { title: 'Certain', text: 'It must happen.' },
    { title: 'Possible or impossible', text: 'It may happen, or it can never happen.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Dao makes one mark for each umbrella at the school gate. How many umbrellas are there?', art: tally(17),
      template: '{0} umbrellas', blanks: [{ answer: 17 }], hint: 'Count the bundles in fives.', solution: ['3 bundles of 5 make 15, and 2 more.', '15 + 2 = <b>17</b> umbrellas.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Anou makes a chart for <b>April</b> in Vientiane. One picture stands for 2 days. How many days were <b>cloudy</b>?', art: pictures(VIENTIANE, '1 picture = 2 days'),
      template: '{0} days', blanks: [{ answer: 12 }], hint: 'Count the clouds, then count in twos.', solution: ['There are 6 clouds.', '2 × 6 = <b>12</b> days.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Today is <b>Monday</b>. Anou says, "Tomorrow is Tuesday." What is the right word?',
      options: ['certain', 'possible, but not certain', 'impossible'], answer: 0, hint: 'Can the day after Monday be anything else?', solution: ['Tuesday always comes after Monday.', 'So it is <b>certain</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Look at the chart for April in Vientiane. How many <b>more</b> sunny days than rainy days were there?', art: pictures(VIENTIANE, '1 picture = 2 days'),
      template: '{0} more', blanks: [{ answer: 2, unit: 'days' }], hint: 'One picture is 2 days, not 1.', solution: ['Sunny: 2 × 5 = 10 days. Rainy: 2 × 4 = 8 days.', '10 − 8 = <b>2</b> more.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A box has <b>5 red</b> and <b>2 yellow</b> spinning tops. Seng takes one without looking. Which is <b>impossible</b>?',
      options: ['He takes a yellow one.', 'He takes a red one.', 'He takes a blue one.'], answer: 2, hint: 'Which colour is not in the box?', solution: ['Red and yellow are both in the box, so both are possible.', 'There is no blue top, so <b>a blue one</b> is impossible.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In a new chart, one umbrella stands for <b>5 days</b>. How many umbrellas show <b>20</b> rainy days?',
      template: '{0} umbrellas', blanks: [{ answer: 4 }], hint: 'Count in fives up to 20.', solution: ['5, 10, 15, 20: that is 4 fives.', '20 ÷ 5 = <b>4</b> umbrellas.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In one week (<b>7</b> days) there were <b>3 more</b> rainy days than dry days. How many of each were there?',
      template: 'rainy {0}, dry {1}', blanks: [{ answer: 5, unit: 'days' }, { answer: 2, unit: 'days' }], hint: 'Take away the 3 extra days, then share equally.', solution: ['7 − 3 = 4, and 4 ÷ 2 = 2 dry days.', '2 + 3 = 5, so <b>5</b> rainy and <b>2</b> dry.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The box has <b>5 red</b> and <b>2 yellow</b> spinning tops. Seng does not look. How many must he take to be <b>certain</b> of getting a red one?',
      template: '{0} tops', blanks: [{ answer: 3 }], hint: 'Think of the worst luck. Which ones could come first?', solution: ['With the worst luck, the first 2 are both yellow.', 'Then only red ones are left, so the next is red: 2 + 1 = <b>3</b> tops.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 2, Unit 1 (showing data): collecting, sorting and counting data and showing it in a chart. The words certain (ແນ່ນອນ), possible (ເປັນໄປໄດ້) and impossible (ເປັນໄປບໍ່ໄດ້), and the last two questions, are enrichment.<br><b>The weather numbers</b> are made up for the lesson. Keep a real weather diary for two weeks and compare.<br><b>Tip:</b> "possible" is not the same as "probably". Ask your child for something that is possible but does not happen often.',
};

/* ---------- Grade 4 · Khao tom stall ---------- */
const KHAOTOM = [['Mon', 20, '#ecb13f'], ['Tue', 35, '#cf5a42'], ['Wed', 25, '#5f9d50'], ['Thu', 40, '#4a86c0'], ['Fri', 60, '#b18cff']];
const JUICE = [['Mon', 25, '#ecb13f'], ['Tue', 35, '#cf5a42'], ['Wed', 50, '#5f9d50'], ['Thu', 30, '#4a86c0']];
const L5 = {
  id: 'L5',
  title: 'Maths in Life: The Khao Tom Stall',
  intro: 'In the week of the boat racing festival, Class 4A and their families make <b>khao tom</b>, sticky rice wrapped in banana leaves. They sell the parcels for the class fund. How many should they make next year? A guess is risky. A <b>column chart</b> and an <b>average</b> make a better plan.',
  skills: ['Read a column chart', 'Find the average', 'Record repeated trials'],
  explore: {
    setup: 'The stall is open for <b>5 afternoons</b>. The chart shows how many khao tom were sold each afternoon. How many is that on average?',
    art: () => columns(KHAOTOM, 60, 10),
    steps: [
      { who: 'weiming', text: 'I read the top of each column: 20, <b>35</b>, 25, 40 and 60. Tuesday stops halfway between 30 and 40.' },
      { who: 'aisyah', text: 'Total: 20 + 35 + 25 + 40 + 60 = <b>180</b> khao tom.' },
      { who: 'leo', mood: 'teach', text: 'Average: 180 ÷ 5 = <b>36</b>. Imagine levelling all five columns to the same height.' },
      { who: 'chloe', mood: 'think', text: 'But on no afternoon did we sell exactly 36, and on Friday we sold 60! If we bring only 36 on the last afternoon, we will <b>run out</b>.' },
      { who: 'arjun', mood: 'happy', text: 'So we use both: the <b>average</b> for the total, and the <b>chart</b> to see which afternoon is busiest.' },
    ],
  },
  keys: [
    { title: 'Read the scale', text: 'Check what one step on the side is worth.' },
    { title: 'Average', text: 'Total ÷ how many numbers.' },
    { title: 'Start at 0', text: 'If the scale does not start at 0, columns can mislead you.' },
    { title: 'Repeat and count', text: 'Toss, tally, and check that the counts add up.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Six pupils in the running team write down their heights in cm: <b>132, 128, 140, 135, 129, 137</b>. How much taller is the tallest than the shortest?',
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Find the greatest and the smallest number in the list.', solution: ['Tallest: 140 cm. Shortest: 128 cm.', '140 − 128 = <b>12</b> cm.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Next to the khao tom, Uncle Souk presses sugarcane juice. The chart shows how many cups he sold. How many did he sell in <b>all 4 afternoons</b>?', art: columns(JUICE, 50, 10),
      template: '{0} cups', blanks: [{ answer: 140 }], hint: 'Two columns stop halfway between two lines.', solution: ['The columns show 25, 35, 50 and 30.', '25 + 35 + 50 + 30 = <b>140</b> cups.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Anou cuts out a card disc: <b>red</b> on one side, <b>white</b> on the other. He tosses it <b>20</b> times and makes a mark each time it lands red side up. How many times did it land <b>white</b> side up?', art: tally(11),
      template: '{0} times', blanks: [{ answer: 9 }], hint: 'Every toss is red or white.', solution: ['The marks show 11 reds.', '20 − 11 = <b>9</b> times.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Uncle Souk sold <b>25, 35, 50</b> and <b>30</b> cups. What is the <b>average</b> for one afternoon?',
      template: '{0} cups', blanks: [{ answer: 35 }], hint: 'Add, then divide by the number of afternoons.', solution: ['Total: 140 cups in 4 afternoons.', '140 ÷ 4 = <b>35</b> cups.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'One cup of juice costs <b>15,000 kip</b>. How much more money did Uncle Souk take on <b>Wednesday</b> (50 cups) than on <b>Thursday</b> (30 cups)?',
      template: '{0} kip', blanks: [{ answer: 300000 }], hint: 'How many more cups did he sell?', solution: ['50 − 30 = 20 more cups.', '15,000 × 20 = <b>300,000</b> kip.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Seng makes a chart of the bottles of water sold. Its scale <b>starts at 40</b>. The columns are Thursday <b>42</b> and Friday <b>48</b>. Friday looks <b>4 times</b> as tall! How many more were <b>really</b> sold on Friday?',
      template: '{0} more', blanks: [{ answer: 6 }], hint: 'Use the numbers, not the heights.', solution: ['Above 40, the columns are 2 and 8 tall, so one looks 4 times the other.', 'Really: 48 − 42 = only <b>6</b> more.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'After <b>4</b> afternoons, Uncle Souk\'s average is <b>35</b> cups. How many must he sell on the <b>5th</b> afternoon to make the average <b>40</b>?',
      template: '{0} cups', blanks: [{ answer: 60 }], hint: 'What total does he need for 5 afternoons?', solution: ['He needs 40 × 5 = 200. He has 35 × 4 = 140.', '200 − 140 = <b>60</b> cups.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The average for <b>5</b> afternoons is <b>36</b> khao tom. Then the class finds a mistake: Wednesday was <b>35</b>, not <b>25</b>. What is the correct average?',
      template: '{0} khao tom', blanks: [{ answer: 38 }], hint: 'How much does the total change? Share that over 5 afternoons.', solution: ['The total grows by 35 − 25 = 10.', '10 ÷ 5 = 2, so the average is 36 + 2 = <b>38</b> khao tom.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 4, Unit 11 (organising data), with column charts from Grade 3, Unit 13. The <b>average</b> is taught in Grade 5, Unit 7, so that part looks ahead. Counting the results of repeated tosses is enrichment.<br><b>The sales numbers</b> are made up for the lesson.<br><b>Tip:</b> look for charts in the news and check where the scale starts. A cut scale is not always wrong, but it makes small differences look big.',
};

/* ---------- Grade 5 · Breakfast survey ---------- */
const FOOD = [['sticky rice', 40, '#ff8a5b'], ['khao piak sen', 25, '#ecb13f'], ['foe', 20, '#7ed08f'], ['khao jee', 15, '#8cc4ff']];
const SCHOOL = [['motorbike', 45, '#ff8a5b'], ['bicycle', 30, '#7ed08f'], ['walking', 20, '#8cc4ff'], ['songthaew', 5, '#ecb13f']];
const p5L5 = {
  id: 'p5L5',
  title: 'Maths in Life: What Did You Have for Breakfast?',
  intro: 'Warm <b>sticky rice</b> from the basket, a bowl of <b>khao piak sen</b> (thick rice noodles) or <b>foe</b> (thin rice noodles), or a <b>khao jee</b> sandwich? In Laos, breakfast may be made at home or bought from a stall on the way to school. A <b>pie chart</b> shows how a whole class is shared out, using <b>percentages</b>.',
  skills: ['Read a pie chart', 'Find a percentage of a total', 'Compare how often'],
  explore: {
    setup: 'Class 5A has <b>40</b> pupils. Each one names one breakfast. Mai draws the pie chart. How many pupils had each breakfast?',
    art: () => pie(FOOD),
    steps: [
      { who: 'chloe', text: 'The whole circle is the whole class: <b>100%</b>. Check: 40 + 25 + 20 + 15 = 100.' },
      { who: 'weiming', text: 'Sticky rice: 40% of 40 = 40 × 40 ÷ 100 = <b>16</b> pupils.' },
      { who: 'aisyah', text: 'Khao piak sen is 25%, a quarter of the circle: 40 ÷ 4 = <b>10</b>. Foe: <b>8</b>. Khao jee: <b>6</b>.' },
      { who: 'leo', mood: 'teach', text: '16 + 10 + 8 + 6 = <b>40</b>. Everyone is counted once.' },
      { who: 'arjun', mood: 'think', text: 'Careful! The chart gives <b>parts</b>, not numbers. 40% of a small class can be fewer pupils than 20% of a big school.' },
    ],
  },
  keys: [
    { title: 'Whole circle', text: 'All the sectors add up to 100%.' },
    { title: 'From % to number', text: 'Total × percent ÷ 100.' },
    { title: 'Know the total', text: 'You cannot compare numbers until you know each total.' },
    { title: 'How often?', text: 'Times it happened ÷ number of tries.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The chart shows how the pupils of one school travel. Pupils who come by motorbike ride behind a parent. One label is missing. What percentage come by <b>songthaew</b> (shared pick-up)?', art: pie([...SCHOOL.slice(0, 3), ['songthaew', 5, '#ecb13f', '?']]),
      template: '{0}%', blanks: [{ answer: 5 }], hint: 'The whole circle is 100%.', solution: ['45 + 30 + 20 = 95.', '100 − 95 = <b>5</b>%.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The school has <b>600</b> pupils. How many come by <b>bicycle</b>?', art: pie(SCHOOL),
      template: '{0} pupils', blanks: [{ answer: 180 }], hint: 'Find 30% of 600.', solution: ['600 × 30 ÷ 100 = <b>180</b> pupils.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Look at the travel chart. Which two groups together make exactly <b>half</b> of the school?', art: pie(SCHOOL),
      options: ['bicycle and songthaew', 'bicycle and walking', 'motorbike and walking'], answer: 1, hint: 'Half of the circle is 50%.', solution: ['Bicycle and songthaew: 35%. Motorbike and walking: 65%.', '<b>Bicycle and walking</b>: 30% + 20% = 50%.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the same school of <b>600</b>, how many <b>more</b> pupils walk (20%) than come by songthaew (5%)?',
      template: '{0} pupils', blanks: [{ answer: 90 }], hint: 'What is the difference in percent?', solution: ['20% − 5% = 15%.', '600 × 15 ÷ 100 = <b>90</b> pupils.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mai tests the dice from a board game. She rolls it <b>50</b> times. A six comes up <b>9</b> times. In what <b>percentage</b> of the rolls did she get a six?',
      template: '{0}%', blanks: [{ answer: 18 }], hint: 'Write 9 out of 50 as a number out of 100.', solution: ['Sixes ÷ rolls: 9 ÷ 50 = 0.18.', 'As a percentage, 0.18 is <b>18</b>%.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In Class 5B, <b>12</b> pupils had khao jee. They are <b>30%</b> of the class. How many pupils are in Class 5B?',
      template: '{0} pupils', blanks: [{ answer: 40 }], hint: 'If 30% is 12 pupils, how many is 10%?', solution: ['10% is 12 ÷ 3 = 4 pupils.', '100% is 4 × 10 = <b>40</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>40%</b> of the <b>45</b> pupils in 5C and <b>20%</b> of the <b>30</b> pupils in 5D had sticky rice. What percentage is that of the <b>two classes together</b>?',
      template: '{0}%', blanks: [{ answer: 32 }], hint: 'Find the numbers of pupils first. Do not just average 40 and 20.', solution: ['5C: 45 × 40 ÷ 100 = 18. 5D: 30 × 20 ÷ 100 = 6.', '18 + 6 = 24 out of 75 pupils.', '24 ÷ 75 = 0.32 = <b>32</b>%. It is not 30%, because 5C is bigger.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On Monday all <b>40</b> pupils of 5A are at school and <b>25%</b> have khao piak sen. On Tuesday <b>4</b> pupils are away, but again <b>25%</b> of those at school have khao piak sen. How many pupils is that on <b>Tuesday</b>?',
      template: '{0} pupils', blanks: [{ answer: 9 }], hint: 'The percentage is the same, but the total is not.', solution: ['On Tuesday 40 − 4 = 36 pupils are at school.', '25% is a quarter: 36 ÷ 4 = <b>9</b> pupils. On Monday it was 10.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 5, Unit 14 (percentages and graphs, including the pie chart). Saying how often a result happened in repeated trials is enrichment.<br><b>The survey</b> is made up for the lesson. Run a real one in class, and let pupils who skipped breakfast answer "nothing yet" without comment.<br><b>Tip:</b> the last two questions show the classic trap: percentages of <b>different totals</b> cannot simply be added or averaged.',
};

/* ---------- Grade 6 (M1) · Rattan balls in the basket ---------- */
const HITS = [[3, 5], [4, 5], [6, 6], [7, 8]];
const throws = () => doubles(HITS, ['Anou', 'Mai'], ['#4a86c0', '#ff8a5b'], 10, 2);
const p6L5 = {
  id: 'p6L5',
  title: 'Maths in Life: Rattan Balls in the Basket',
  intro: 'It is sports day. One game uses the light rattan ball from <b>katoh</b>. In a real katoh match the players use their feet, knees and heads, but here you <b>throw</b> the ball into a big bamboo basket. Who has the best chance of a hit? <b>Experimental probability</b> can tell us: hits ÷ throws.',
  skills: ['Read a double column chart', 'Find experimental probability', 'Use it to predict'],
  explore: {
    setup: 'A ball that lands in the basket is a <b>hit</b>. Before sports day, Anou and Mai each play <b>4 rounds of 10 throws</b>. The chart shows their hits. Who should throw for the team?',
    art: throws,
    steps: [
      { who: 'weiming', text: 'My hits: 3 + 4 + 6 + 7 = 20 out of 40 throws. My experimental probability is 20 ÷ 40 = <b>0.5</b>.' },
      { who: 'chloe', text: 'Mine: 5 + 5 + 6 + 8 = 24 out of 40. That is 24 ÷ 40 = <b>0.6</b>.' },
      { who: 'aisyah', mood: 'think', text: 'So Mai is ahead. But look at the chart: Anou gets <b>better every round</b>.' },
      { who: 'leo', mood: 'teach', text: 'Both facts matter. The probability uses <b>all</b> the throws, and the chart shows the <b>change</b>. With only 40 throws, luck still plays a part. More throws give a better estimate.' },
    ],
  },
  keys: [
    { title: 'Experimental probability', text: 'Times it happened ÷ number of trials.' },
    { title: 'Between 0 and 1', text: '0 means it never happened. 1 means it happened every time.' },
    { title: 'Double columns', text: 'Compare two sets side by side. Check the colours.' },
    { title: 'More trials', text: 'The more trials, the better the estimate.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Seng throws the rattan ball <b>25</b> times and gets <b>10</b> hits. What is his experimental probability of a hit, as a <b>decimal</b>?',
      template: '{0}', blanks: [{ answer: 0.4 }], hint: 'Hits ÷ throws.', solution: ['Hits ÷ throws: 10 ÷ 25 = <b>0.4</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at the chart. By how many hits did Mai beat Anou <b>in Round 1</b>?', art: throws(),
      template: '{0} hits', blanks: [{ answer: 2 }], hint: 'Check which colour is Mai.', solution: ['Round 1: Mai 5, Anou 3.', '5 − 3 = <b>2</b> hits.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Dao tosses a card disc, red on one side and white on the other, <b>50</b> times. It lands <b>red</b> side up <b>28</b> times. What is the experimental probability of <b>white</b>, as a decimal?',
      template: '{0}', blanks: [{ answer: 0.44 }], hint: 'How many times did it land white side up?', solution: ['White: 50 − 28 = 22 times.', 'Probability: 22 ÷ 50 = <b>0.44</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Anou rolls a dice <b>60</b> times. What is the experimental probability of an <b>even</b> number, as a decimal?', art: diceTable([8, 11, 9, 12, 10, 10]),
      template: '{0}', blanks: [{ answer: 0.55 }], hint: 'Add the times for 2, 4 and 6.', solution: ['Even numbers: 11 + 12 + 10 = 33 times.', 'Probability: 33 ÷ 60 = <b>0.55</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In <b>20</b> throws, Dao\'s experimental probability of a hit is <b>0.35</b>. How many times did she <b>miss</b>?',
      template: '{0} times', blanks: [{ answer: 13 }], hint: 'Find the hits first.', solution: ['Hits: 0.35 × 20 = 7.', 'Misses: 20 − 7 = <b>13</b> times.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three pupils estimate the chance that a bottle cap lands the right way up. Whose estimate is the <b>most reliable</b>?',
      options: ['Noy: 3 out of 5 tosses', 'Bounmy: 11 out of 20 tosses', 'Latsamy: 92 out of 200 tosses'], answer: 2, hint: 'Who has the most trials?', solution: ['With few tosses, luck changes the result a lot.', '<b>Latsamy</b> tossed 200 times, so her estimate is the most reliable.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mai has <b>24</b> hits in <b>40</b> throws. She throws <b>10</b> more times. How many of them must be hits to raise her experimental probability to <b>0.64</b>?',
      template: '{0} hits', blanks: [{ answer: 8 }], hint: 'She will have 50 throws in all.', solution: ['0.64 × 50 = 32 hits in all.', '32 − 24 = <b>8</b> hits.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bag holds <b>40</b> beads, some red and some blue. Bounmy takes one, writes down the colour and puts it back. After <b>100</b> turns he has seen red <b>75</b> times. About how many beads are <b>red</b>?',
      template: 'about {0} beads', blanks: [{ answer: 30 }], hint: 'Use the experimental probability as an estimate.', solution: ['The experimental probability of red is 75 ÷ 100 = 0.75.', '0.75 × 40 = <b>30</b>, so about 30 beads are red. It is an estimate, not a proof.'] },
  ],
  adult: '<b>Beyond primary:</b> experimental probability is usually M1 or later. Reading the double column chart builds on Grade 5, Unit 14 (percentages and graphs).<br><b>The game</b> is a simple throwing game for a school sports day, played for fun, and the scores here are made up. Any light ball and any basket will do.<br><b>Tip:</b> toss a bottle cap 20 times, then 100 times, and compare the two estimates.',
};

export default { p1L6, p2L7, L5, p5L5, p6L5 };
