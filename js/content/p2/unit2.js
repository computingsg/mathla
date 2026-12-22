// P2 Unit 2 · Sense of Size — original content, Lao context.
// Topics: units of length (cm, m); units of mass (g, kg) with balance puzzles.
import { svg, T, INK } from './draw.js';

// a ruler from 0 to n cm with an object bar of length len cm above it
function ruler(n, len, { label = '', name = '', from = 0 } = {}) {
  const s = Math.min(26, 360 / n), W = n * s + 40;
  let g = `<rect x="14" y="44" width="${n * s}" height="26" fill="#ffe9b3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) g += `<line x1="${14 + i * s}" y1="44" x2="${14 + i * s}" y2="56" stroke="${INK}" stroke-width="1.6"/>` + T(14 + i * s, 66, i, { size: 11 });
  g += `<rect x="${14 + from * s}" y="14" width="${len * s}" height="20" rx="4" fill="#4a86c0" stroke="${INK}" stroke-width="2"/>`;
  if (name) g += T(14 + (from + len / 2) * s, 29, name, { size: 12, fill: '#fff' });
  return svg(`0 0 ${W} 78`, g, label || `A ruler in centimetres from 0 to ${n}, with an object ${len} cm long`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a balance: left items, right items; tilt: -1 left down, 0 level, 1 right down
export function balance(left, right, { tilt = 0, label = '' } = {}) {
  const dy = tilt * 10, W = 300;
  const pan = (cx, cy, items) => {
    let g = `<path d="M${cx - 52} ${cy} h104 l-14 14 h-76 z" fill="#cfd8e6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<line x1="${cx}" y1="${cy - 46}" x2="${cx - 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/><line x1="${cx}" y1="${cy - 46}" x2="${cx + 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/>`;
    const n = items.length, w = Math.min(28, 96 / Math.max(n, 1));
    items.forEach((it, i) => {
      const x = cx - (n * w) / 2 + i * w + w / 2;
      g += `<circle cx="${x}" cy="${cy - w / 2}" r="${w / 2 - 1}" fill="${it.c}" stroke="${INK}" stroke-width="1.4"/>` + T(x, cy - w / 2 + 4, it.t || '', { size: Math.min(11, w / 2.4), fill: INK });
    });
    return g;
  };
  let g = `<path d="M150 64 v66 M118 134 h64" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><polygon points="150,58 141,72 159,72" fill="#ecb13f" stroke="${INK}" stroke-width="2"/>`;
  g += `<line x1="58" y1="${64 + dy}" x2="242" y2="${64 - dy}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  g += pan(58, 64 + dy + 46, left) + pan(242, 64 - dy + 46, right);
  return svg(`0 0 ${W} 140`, g, label, 'style="max-width:300px"');
}
export const FRUIT = {
  apple: { c: '#cf5a42', t: 'A' }, orange: { c: '#ffb347', t: 'O' }, mango: { c: '#ffd84a', t: 'M' }, papaya: { c: '#ff9f6b', t: 'P' },
  pear: { c: '#b8e07a', t: 'Pe' }, weight: { c: '#9aa6ba', t: '' },
};
const many = (k, n) => Array(n).fill(FRUIT[k]);
const kg = (n, t) => Array(n).fill({ c: '#9aa6ba', t });

// ---------- t02 · Units of length ----------
const t02 = {
  id: 'p2t02',
  title: 'Units of Length',
  intro: 'We measure short things in <b>centimetres</b> (cm) and long things in <b>metres</b> (m). <b>1 m = 100 cm</b>. A finger is about 1 cm wide; a big step is about 1 m. Always ask: does my answer make sense?',
  skills: ['Choose cm or m', '1 m = 100 cm', 'Check that it makes sense'],
  explore: {
    setup: 'Seng writes in his diary: "My pencil is <b>15 m</b> long and our classroom door is <b>2 cm</b> tall." Mai laughs. What has Seng mixed up?',
    art: () => ruler(15, 15, { name: 'pencil · ສໍດຳ', label: 'A pencil lying along a ruler from 0 to 15 centimetres' }),
    steps: [
      { who: 'chloe', mood: 'happy', text: 'A pencil as long as 15 metres? That\'s longer than a bus!' },
      { who: 'leo', mood: 'teach', text: 'A pencil fits on a 15 cm ruler, so it is <b>15 cm</b> long. Centimetres are for short things.' },
      { who: 'arjun', mood: 'think', text: 'And the door is much taller than me. I\'m more than 1 m tall… so the door must be about <b>2 m</b>!' },
      { who: 'leo', mood: 'teach', text: 'Right. <b>1 m = 100 cm</b>, so 2 m = 200 cm. The door is about 200 cm tall, not 2 cm.' },
      { who: 'aisyah', text: 'So Seng just swapped the units. 15 <b>cm</b> pencil, 2 <b>m</b> door.' },
    ],
  },
  keys: [
    { title: 'cm for short things', text: 'Pencils, books, fingers and leaves are measured in centimetres.' },
    { title: 'm for long things', text: 'Doors, classrooms, long-tail boats and buses are measured in metres.' },
    { title: '1 m = 100 cm', text: 'To change metres to centimetres, multiply by 100: 3 m = 300 cm.' },
    { title: 'Mixed units', text: '2 m 40 cm = 200 cm + 40 cm = 240 cm.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which length is about right for the <b>height of a green city bus</b> in Vientiane?',
      options: ['3 cm', '30 cm', '3 m', '30 m'], answer: 2,
      hint: 'A bus is taller than a grown-up, but much shorter than a tall coconut palm.',
      solution: ['3 cm and 30 cm are far too short.', '30 m is as tall as a building with 10 floors. A bus is about <b>3 m</b> tall.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '4 m = {0} cm &nbsp;&nbsp; 600 cm = {1} m', blanks: [{ answer: 400, label: '4 m in cm' }, { answer: 6, label: '600 cm in m' }],
      hint: '1 m = 100 cm.', solution: ['4 × 100 cm = <b>400 cm</b>.', '600 cm = 6 hundreds of cm = <b>6 m</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['1 m', '90 cm', '>'], ['300 cm', '3 m', '='], ['2 m', '250 cm', '<'], ['5 m 5 cm', '550 cm', '<']],
      hint: 'Change the metres into centimetres first.',
      solution: ['1 m = 100 cm &gt; 90 cm', '300 cm = 3 m', '2 m = 200 cm &lt; 250 cm', '5 m 5 cm = 505 cm &lt; 550 cm'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Dao is <b>1 m 28 cm</b> tall. How tall is she in centimetres?',
      template: '{0} cm', blanks: [{ answer: 128 }],
      hint: '1 m = 100 cm. Add the 28 cm.', solution: ['1 m 28 cm = 100 cm + 28 cm = <b>128 cm</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A strip of woven cloth from Houaphanh is <b>2 m</b> long. Mai cuts it into <b>4</b> equal pieces to make handles for cloth bags. How long is each piece?',
      template: '{0} cm', blanks: [{ answer: 50 }],
      hint: 'Change 2 m into cm first.', solution: ['2 m = 200 cm.', '200 cm ÷ 4 = <b>50 cm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Anou helps Grandpa Bounmy make a long stick for picking mangoes. He joins a <b>1 m 60 cm</b> bamboo pole and an <b>80 cm</b> pole end to end. How long is the new pole?',
      template: '{0} m {1} cm', blanks: [{ answer: 2, label: 'metres' }, { answer: 40, label: 'centimetres' }],
      hint: '60 cm + 80 cm = 140 cm, which is more than 1 m.', solution: ['160 cm + 80 cm = 240 cm.', '240 cm = <b>2 m 40 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A frog beside the rice field jumps <b>30 cm</b> each time. How many jumps does it need to go <b>3 m</b>?',
      template: '{0} jumps', blanks: [{ answer: 10 }],
      hint: '3 m = 300 cm. How many 30s make 300?', solution: ['3 m = 300 cm.', '300 ÷ 30 = <b>10</b> jumps.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Put these in order from <b>shortest</b> to <b>longest</b>: A = 1 m 9 cm, B = 190 cm, C = 1 m 90 cm, D = 119 cm.',
      options: ['A, D, B, C', 'A, D, B = C', 'D, A, C, B', 'A, B, C, D'], answer: 1,
      hint: 'Change all of them into centimetres.',
      solution: ['A = 109 cm, B = 190 cm, C = 190 cm, D = 119 cm.', 'Shortest to longest: A, D, then B and C are equal: <b>A, D, B = C</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Seng\'s stride is about <b>50 cm</b>. He takes <b>24</b> strides along one side of the village hall. About how long is that side?',
      template: 'about {0} m', blanks: [{ answer: 12 }],
      hint: 'Two strides make 100 cm = 1 m.', solution: ['2 strides = 100 cm = 1 m.', '24 strides = 12 lots of 2 strides = <b>12 m</b>.'] },
  ],
  adult: '<b>Lao curriculum link:</b> <b>Grade 2</b>, units of length (cm and mm first, then m). Length comes back in Grade 3 with the kilometre. Longer questions with mixed units, such as 2 m 40 cm = 240 cm, are the ★★ and ★★★ part of this page.<br><b>Common mistakes:</b> writing 2 m 5 cm as 25 cm; choosing a unit without picturing the real object.<br><b>Tip:</b> keep "benchmarks" in mind: a finger is about 1 cm, a big step or a door width is about 1 m.',
};

// ---------- t03 · Units of mass ----------
const t03 = {
  id: 'p2t03',
  title: 'Units of Mass',
  intro: 'We measure light things in <b>grams</b> (g) and heavy things in <b>kilograms</b> (kg). <b>1 kg = 1000 g</b>. On a balance, the heavier side goes <b>down</b>. If two things balance, they have the same mass, so you can <b>swap</b> one for the other.',
  skills: ['Choose g or kg', '1 kg = 1000 g', 'Swap things that balance'],
  explore: {
    setup: 'At the morning market in Pakse, Dao sees a balance on a fruit stall. <b>3 oranges</b> balance <b>1 mango</b>, and <b>2 mangoes</b> balance <b>1 papaya</b>. How many oranges would balance the papaya?',
    art: () => balance(many('orange', 3), many('mango', 1), { label: 'A balance with 3 oranges on the left and 1 mango on the right, level' }) + balance(many('mango', 2), many('papaya', 1), { label: 'A balance with 2 mangoes on the left and 1 papaya on the right, level' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no oranges next to the papaya. How can I tell?' },
      { who: 'leo', mood: 'teach', text: 'Things that balance have the same mass, so we can <b>swap</b> them. The papaya balances 2 mangoes.' },
      { who: 'weiming', text: 'And each mango balances 3 oranges. So swap each mango for 3 oranges: 3 + 3 = <b>6 oranges</b>!' },
      { who: 'leo', mood: 'teach', text: 'Now the units. Fruit is weighed in <b>grams</b> or <b>kilograms</b>. If one orange is 100 g, the papaya is 6 × 100 g = 600 g.' },
      { who: 'chloe', mood: 'happy', text: 'That\'s less than 1 kg, because <b>1 kg = 1000 g</b>.' },
    ],
  },
  keys: [
    { title: 'g for light things', text: 'A paper clip, an egg and an orange are weighed in grams.' },
    { title: 'kg for heavy things', text: 'A sack of rice, a pig and you are weighed in kilograms.' },
    { title: '1 kg = 1000 g', text: '3 kg = 3000 g, and 2 kg 500 g = 2500 g.' },
    { title: 'Swap on a balance', text: 'If A balances B, you can replace A with B anywhere.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is about the mass of a <b>bag of sticky rice</b> from the village shop?',
      options: ['5 g', '50 g', '5 kg', '500 kg'], answer: 2,
      hint: 'You can carry a bag of rice, but it feels heavy.',
      solution: ['5 g and 50 g are lighter than an egg.', '500 kg is as heavy as a big water buffalo. A bag of rice is about <b>5 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '3 kg = {0} g &nbsp;&nbsp; 2 kg 300 g = {1} g', blanks: [{ answer: 3000, label: '3 kg in g' }, { answer: 2300, label: '2 kg 300 g in g' }],
      hint: '1 kg = 1000 g.', solution: ['3 × 1000 g = <b>3000 g</b>.', '2000 g + 300 g = <b>2300 g</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is heavier: a big sack holding <b>2 kg</b> of fluffy kapok for stuffing pillows, or a small bag holding <b>2 kg</b> of rice?',
      options: ['The kapok', 'The rice', 'They have the same mass'], answer: 2,
      hint: 'Read the masses carefully.',
      solution: ['Both are 2 kg, so they have <b>the same mass</b>. The kapok just takes up much more space.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'One mango has a mass of <b>200 g</b>. <b>3</b> mangoes balance <b>1</b> pineapple. What is the mass of the pineapple?',
      art: balance(many('mango', 3), [{ c: '#c98b2a', t: 'Pi' }], { label: 'A balance with 3 mangoes on the left and 1 pineapple on the right, level' }),
      template: '{0} g', blanks: [{ answer: 600 }],
      hint: 'The pineapple has the same mass as 3 mangoes.', solution: ['3 × 200 g = <b>600 g</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A bag of sticky rice has a mass of <b>5 kg</b>. Mum takes out <b>1 kg 200 g</b> to soak overnight. How much rice is left in the bag?',
      template: '{0} g', blanks: [{ answer: 3800 }],
      hint: 'Change both to grams: 5000 g and 1200 g.', solution: ['5000 g − 1200 g = <b>3800 g</b> (that is 3 kg 800 g).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>2</b> guavas balance <b>1</b> mango. <b>3</b> mangoes balance <b>1</b> small watermelon. How many guavas balance the watermelon?',
      template: '{0} guavas', blanks: [{ answer: 6 }],
      hint: 'Swap each mango for 2 guavas.', solution: ['Watermelon = 3 mangoes.', 'Each mango = 2 guavas, so 3 mangoes = 3 × 2 = <b>6 guavas</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The balance is level. Each grey weight is <b>1 kg</b>. All the mangoes have the same mass. What is the mass of one mango?',
      art: balance([...many('mango', 4), ...kg(1, '1kg')], kg(3, '1kg'), { label: 'A level balance: 4 mangoes and one 1 kg weight on the left, three 1 kg weights on the right' }),
      template: '{0} g', blanks: [{ answer: 500 }],
      hint: 'Take 1 kg off both sides. What is left?', solution: ['Take one 1 kg weight off each side: 4 mangoes balance 2 kg.', '2 kg = 2000 g, and 2000 g ÷ 4 = <b>500 g</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A small basket with <b>10</b> eggs in it has a mass of <b>700 g</b>. The empty basket is <b>100 g</b>. What is the mass of one egg?',
      template: '{0} g', blanks: [{ answer: 60 }],
      hint: 'Take away the basket first.', solution: ['The eggs alone: 700 g − 100 g = 600 g.', 'One egg: 600 g ÷ 10 = <b>60 g</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>1</b> papaya balances <b>2</b> mangoes. <b>1</b> mango balances <b>1</b> orange and <b>1</b> guava. <b>1</b> guava balances <b>2</b> oranges. How many oranges balance the papaya?',
      template: '{0} oranges', blanks: [{ answer: 6 }],
      hint: 'First find how many oranges balance one mango.', solution: ['1 mango = 1 orange + 1 guava = 1 orange + 2 oranges = 3 oranges.', '1 papaya = 2 mangoes = 2 × 3 = <b>6 oranges</b>.'] },
  ],
  adult: '<b>Lao curriculum link:</b> <b>Grade 3</b>, weight (g, kg), so this page looks ahead. In Grade 2, children can compare which thing is heavier and do the balance puzzles, and leave the questions with 1 kg = 1000 g for later.<br><b>Common mistakes:</b> thinking big things are always heavy (a big balloon is light); writing 2 kg 300 g as 2300 kg or 23 g.<br><b>Tip:</b> the balance puzzles train the idea of substitution, which children will meet again in "Shapes That Stand for Numbers" (Topic 16).',
};

export default { p2t02: t02, p2t03: t03 };
