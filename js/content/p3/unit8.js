// P3 Unit 8 · Work Backwards — original content, Lao context.
// Topics: fixing mistakes in × and ÷; Maths Story: the monkeys and the rambutans (work backwards, "borrow and give back").
import { svg, T, INK } from './draw.js';

// a backwards flow chart: start ? → op → op → result, with the reversed ops underneath
function flow(ops, result, { label = '', back = true, start = '?' } = {}) {
  const bw = 58, aw = 70, h = 34, W = (ops.length + 1) * bw + ops.length * aw + 16;
  let g = '', x = 8;
  const box = (x, t, hl) => `<rect x="${x}" y="18" width="${bw}" height="${h}" rx="8" fill="${hl ? '#fbefcf' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + T(x + bw / 2, 40, t, { size: 16, fill: hl ? '#cf5a42' : INK, font: 'Bree Serif, sans-serif' });
  g += box(x, start, true);
  ops.forEach(([f, b], i) => {
    const a = x + bw, c = a + aw;
    g += `<path d="M${a + 4} 28 H${c - 6} m-7 -5 l7 5 l-7 5" fill="none" stroke="#5f9d50" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 14, f, { size: 14, fill: '#1a9e5a' });
    if (back) g += `<path d="M${c - 4} 44 H${a + 6} m7 -5 l-7 5 l7 5" fill="none" stroke="#cf5a42" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 68, b, { size: 14, fill: '#cf5a42' });
    x = c; g += box(x, i === ops.length - 1 ? String(result) : '', false);
  });
  return svg(`0 0 ${W} 78`, g, label || 'A flow chart from the start number to the result, with the undo steps underneath', `style="max-width:${Math.min(W, 470)}px"`);
}
// rambutan piles: groups of counts, extra ones shown separately
function piles(groups, extra = 0, { label = '', hide = -1 } = {}) {
  const r = 6, s = 15;
  let g = '', x = 10, H = 70;
  if (extra) { for (let i = 0; i < extra; i++) g += `<circle cx="${x + r}" cy="${50 - i * 14}" r="${r}" fill="#cf5a42" stroke="${INK}" stroke-width="1.2"/>`; x += 26; }
  groups.forEach((n, k) => {
    const cols = Math.min(n, 5), rows = Math.ceil(n / 5), w = cols * s + 10;
    g += `<rect x="${x}" y="8" width="${w}" height="56" rx="10" fill="${k === hide ? '#eef1f6' : '#fff7e8'}" stroke="${k === hide ? '#9aa6ba' : INK}" stroke-width="1.6" ${k === hide ? 'stroke-dasharray="5 4"' : ''}/>`;
    for (let i = 0; i < n; i++) g += `<circle cx="${x + 5 + (i % 5) * s + s / 2}" cy="${58 - Math.floor(i / 5) * s - s / 2 + 2}" r="${r}" fill="#e2403b" stroke="#7a1d1b" stroke-width="1"/>`;
    x += w + 10;
  });
  return svg(`0 0 ${x + 4} ${H}`, g, label, `style="max-width:${Math.min(x + 4, 440)}px"`);
}

// ---------- t22 · Fixing mistakes in × and ÷ ----------
const t22 = {
  id: 'p3t22',
  title: 'Fixing Mistakes in × and ÷',
  intro: 'When someone makes a mistake in a calculation, work <b>backwards</b> from their wrong answer to find the original number. Then do the <b>correct</b> calculation. To undo × use ÷; to undo + use −.',
  skills: ['Undo each step', 'Find the starting number', 'Then do it the right way'],
  explore: {
    setup: 'Seng\'s homework says "multiply a number by <b>6</b>". By mistake he <b>divided</b> by 6 and got <b>7</b>. He spots his own mistake when he checks his work. What is the correct answer?',
    art: () => flow([['÷ 6 (mistake)', '× 6']], 7, { label: 'Flow chart: an unknown number divided by 6 gives 7; undo by multiplying 7 by 6' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Oops! Do I have to start my homework all over?' },
      { who: 'leo', mood: 'teach', text: 'No, work backwards! Your number ÷ 6 = 7. Undo the ÷ 6 by doing <b>× 6</b>: 7 × 6 = <b>42</b>. That was the number.' },
      { who: 'chloe', text: 'Now do it properly: 42 × 6 = <b>252</b>.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s another mistake: Dao had to work out a number × 36 but copied it as × 63. Her answer was 270 too big. 63 − 36 = 27, so 27 × the number = 270.' },
      { who: 'aisyah', mood: 'happy', text: 'So the number is 10, and the right answer is 10 × 36 = <b>360</b>!' },
    ],
  },
  keys: [
    { title: 'Undo in reverse', text: 'Start from the end and undo the steps in the opposite order.' },
    { title: 'Opposites', text: '× and ÷ undo each other; + and − undo each other.' },
    { title: 'Find the number first', text: 'Get the original number, then do the correct calculation.' },
    { title: 'Copied a digit wrongly?', text: 'The difference in answers = the number × the difference in the multipliers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mai should have <b>divided</b> a number by 4, but she <b>multiplied</b> it by 4 and got 96. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Undo × 4 first.', solution: ['The number: 96 ÷ 4 = 24.', 'Correct: 24 ÷ 4 = <b>6</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Anou should have <b>multiplied</b> a number by 8, but he <b>added</b> 8 and got 20. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 96 }],
      hint: 'Undo + 8 first.', solution: ['The number: 20 − 8 = 12.', 'Correct: 12 × 8 = <b>96</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work backwards. I think of a number, multiply it by 4, take away 6, then divide by 2. I get <b>15</b>. What was my number?',
      art: flow([['× 4', '÷ 4'], ['− 6', '+ 6'], ['÷ 2', '× 2']], 15, { label: 'Flow chart: a number times 4, minus 6, divided by 2 gives 15, with undo steps underneath' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Start at 15: × 2, then + 6, then ÷ 4.', solution: ['15 × 2 = 30, 30 + 6 = 36, 36 ÷ 4 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Seng should have multiplied a number by 5, but he divided it by 5 and got 9. How much <b>bigger</b> is the correct answer than his answer?',
      template: '{0}', blanks: [{ answer: 216 }],
      hint: 'Find the number, then the correct answer.', solution: ['Number: 9 × 5 = 45. Correct: 45 × 5 = 225.', '225 − 9 = <b>216</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Grandma Kham needs <b>47</b> bamboo strips for each basket. Dao works out how many strips to cut for all the baskets, but she uses <b>41</b> instead of 47 and gets <b>246</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 282 }],
      hint: 'Number of baskets × 41 = 246.', solution: ['Number of baskets: 246 ÷ 41 = 6.', 'Correct: 6 × 47 = <b>282</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Each box holds <b>25</b> oranges. Mai works out how many oranges are in all the boxes, but she copies 25 as <b>52</b>. Her answer is <b>81</b> too big. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 75 }],
      hint: '52 − 25 = 27. So 27 × the number of boxes = 81.', solution: ['The number of boxes: 81 ÷ 27 = 3.', 'Correct: 3 × 25 = <b>75</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Anou should have taken 15 away from a number and then multiplied by 3. Instead he <b>added</b> 15 and then multiplied by 3, getting <b>99</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Undo his steps: ÷ 3, then − 15.', solution: ['99 ÷ 3 = 33, 33 − 15 = 18: the number is 18.', 'Correct: (18 − 15) × 3 = <b>9</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Seng helps to pack limes. He should put <b>9</b> in each bag, but he puts <b>6</b> in each bag and fills exactly <b>12</b> bags. How many bags should there be?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'First find how many limes there are: 12 × 6.', solution: ['Limes: 12 × 6 = 72.', 'Correct: 72 ÷ 9 = <b>8</b> bags'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mai gives <b>half</b> of her stickers <b>plus 2</b> to Seng. Then she gives <b>half</b> of the rest to Dao. She has <b>6</b> left. How many stickers did she have at first?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Before Dao she had 2 × 6. Before Seng: add 2, then double.', solution: ['Before Dao: 6 × 2 = 12.', 'Before Seng: (12 + 2) × 2 = <b>28</b>', 'Check: 28 → gives 16, leaves 12 → gives 6, leaves 6 ✓'] },
  ],
  adult: '<b>Lao curriculum link:</b> Grade 3 (multiplication, division, written multiplication and written division), using the opposite operation to check. Questions e and f divide by a 2-digit number, close to Grade 4 (division). "Work backwards" (ຄິດຍ້ອນກັບ) as a method, and questions g and i, are enrichment.<br><b>Common mistakes:</b> undoing in the forward order instead of the reverse order; forgetting to do the correct calculation at the end.<br><b>Tip:</b> draw a flow chart with arrows, then add "undo" arrows going the other way.',
};

// ---------- S3 · Maths Story: the monkeys and the rambutans ----------
const S3 = {
  id: 'p3S3',
  title: 'The Monkeys and the Rambutans',
  intro: 'A famous old puzzle about monkeys sharing fruit has puzzled grown-ups for a hundred years. Here is a smaller version, set in a Lao forest. Working backwards gets very messy — but a clever trick of <b>borrowing</b> some fruit makes it easy.',
  skills: ['Work backwards', 'Borrow and give back', 'Spot the pattern'],
  explore: {
    setup: 'In this story, Anou and Khaen hide behind a tree at the edge of a forest in Savannakhet and watch three monkeys with a pile of rambutans. The <b>first</b> monkey splits the pile into <b>3 equal piles</b> with <b>1 left over</b>. It eats the extra one, hides one pile, and pushes the other two piles back together. Then the <b>second</b> monkey comes along and does exactly the same, and then the <b>third</b>. What is the <b>smallest</b> number of rambutans the pile could have had?',
    art: () => piles([8, 8, 8], 1, { hide: 2, label: 'Rambutans in three equal piles of 8, with 1 left over; the third pile is dashed to show it is hidden' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Each time it splits into 3 with 1 left over. Let\'s just try numbers… 4? 7? It gets stuck after one monkey.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s the trick. What if we <b>lend</b> the pile <b>2</b> rambutans? Then the pile splits into 3 equal piles exactly, and each pile is one bigger.' },
      { who: 'chloe', mood: 'think', text: 'And when one pile is hidden, the 2 lent rambutans are still in the part that is left?' },
      { who: 'leo', mood: 'teach', text: 'Yes! So every time, the pile + 2 can be split into 3 exactly. After three monkeys: (pile + 2) ÷ 3 ÷ 3 ÷ 3 must be a whole number.' },
      { who: 'aisyah', text: 'The smallest is when it equals 1: pile + 2 = 3 × 3 × 3 = 27, so the pile is <b>25</b>!' },
      { who: 'weiming', mood: 'happy', text: 'Check: 25 → 1 eaten, 8 hidden, 16 left. 16 → 1, 5, 10 left. 10 → 1, 3, 6 left ✓' },
    ],
  },
  keys: [
    { title: 'Work backwards', text: 'Undo the last step first. "Half plus 2 given away" is undone by "+ 2, then × 2".' },
    { title: 'Borrow to make it even', text: 'If a pile always has 1 left over when split into 3, lending 2 makes it split exactly.' },
    { title: 'Give it back', text: 'At the end, take away what you borrowed.' },
    { title: 'Check forwards', text: 'Run the story forwards with your answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A number is doubled, then 3 is added. The answer is <b>25</b>. What is the number?',
      template: '{0}', blanks: [{ answer: 11 }],
      hint: 'Undo + 3, then undo × 2.', solution: ['25 − 3 = 22, 22 ÷ 2 = <b>11</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A fruit seller sells <b>half</b> of her rambutans, then <b>4</b> more. She has <b>10</b> left. How many did she have at first?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Before selling the 4 more, she had 14.', solution: ['10 + 4 = 14, which is half.', 'At first: 14 × 2 = <b>28</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In the story, the pile starts with <b>25</b> rambutans. How many are left at the end, after all three monkeys?',
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Follow the story forwards.', solution: ['25 → 16 → 10 → <b>6</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Only <b>two</b> monkeys do the same thing (3 equal piles, 1 left over, eat it, hide one pile). What is the smallest number the pile could have had?',
      template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Borrow 2: pile + 2 = 3 × 3.', solution: ['Pile + 2 = 9, so the pile is <b>7</b>.', 'Check: 7 → 1 eaten, 2 hidden, 4 left; 4 → 1, 1, 2 left ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Two monkeys each split the pile into <b>4</b> equal piles with <b>1</b> left over, eat the extra one and hide <b>one</b> pile. What is the smallest number the pile could have had?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Now borrow 3, so pile + 3 splits into 4 exactly, twice.', solution: ['Pile + 3 = 4 × 4 = 16, so the pile is <b>13</b>.', 'Check: 13 → 1, 3 hidden, 9 left; 9 → 1, 2 hidden, 6 left ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In the story with three monkeys, 25 is the smallest pile. What is the <b>next</b> smallest pile that works?',
      template: '{0}', blanks: [{ answer: 52 }],
      hint: 'Pile + 2 must be a multiple of 27.', solution: ['Pile + 2 = 54, so the pile is <b>52</b>.', 'Check: 52 → 34 → 22 → 14 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A green city bus leaves the Talat Sao bus station in Vientiane. At the first stop, <b>half</b> of the passengers get off and <b>3</b> get on. At the second stop, <b>half</b> get off and <b>2</b> get on. Now there are <b>9</b> passengers. How many were on the bus at the start?',
      art: flow([['half off', '× 2'], ['+ 3', '− 3'], ['half off', '× 2'], ['+ 2', '− 2']], 9, { label: 'Flow chart of the bus trip with undo steps underneath' }),
      template: '{0}', blanks: [{ answer: 22 }],
      hint: 'Undo from the end: − 2, × 2, − 3, × 2.', solution: ['9 − 2 = 7, 7 × 2 = 14, 14 − 3 = 11, 11 × 2 = <b>22</b>', 'Check: 22 → 11 + 3 = 14 → 7 + 2 = 9 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A patch of lotus leaves <b>doubles</b> in size every day. It covers the whole pond on day <b>12</b>. On which day did it cover <b>half</b> the pond?',
      template: 'day {0}', blanks: [{ answer: 11 }],
      hint: 'Go back one day.', solution: ['The day before it covers the whole pond, it covered half: day <b>11</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The famous version has <b>five</b> monkeys, each splitting the pile into <b>5</b> equal piles with <b>1</b> left over, eating it and hiding one pile. What is the smallest pile? (Use the borrowing trick!)',
      template: '{0}', blanks: [{ answer: 3121 }],
      hint: 'Borrow 4. Pile + 4 must split into 5 exactly, five times.', solution: ['Pile + 4 = 5 × 5 × 5 × 5 × 5 = 3125.', 'The pile is <b>3121</b>.'] },
  ],
  adult: '<b>Lao curriculum link:</b> Enrichment: not in the primary textbooks. It practises "work backwards" (ຄິດຍ້ອນກັບ) and the idea of an invariant trick (borrowing and giving back).<br><b>Where the idea comes from:</b> versions of this puzzle with sailors and coconuts were popular in the 1920s. The Nobel Prize-winning physicist Tsung-Dao Lee shared the five-monkeys version with gifted students in China in 1979, and showed the "borrow 4" trick.<br><b>Common mistakes:</b> forgetting the eaten fruit; giving back the borrowed fruit too early.<br><b>Tip:</b> act it out with 25 small objects.',
};

export default { p3t22: t22, p3S3: S3 };
