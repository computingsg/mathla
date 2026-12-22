// P6 Unit 6 · Let a Part Be Unknown — original content, Lao context.
// Topics: give a repeated or nearly-equal part a letter so the working collapses; Maths in Life: round bamboo tray sizes.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
// a continued fraction 1/(a + 1/(b + 1/(…))) built from the list of whole parts; last may be a string such as 'x'
const CF0 = (parts, top = 1) => parts.length === 1 ? F(top, parts[0]) : F(top, parts[0] + ' + ' + CF0(parts.slice(1)));
const CF = parts => `<span class="cf">${CF0(parts)}</span>`;
const W = h => `<span class="cf">${h}</span>`;

// round bamboo trays side by side, drawn to scale: list of diameters (cm)
function trays(ds, { s = 4, label = '', gap = 18, names = null } = {}) {
  const H = Math.max(...ds) * s + 40;
  let x = 10, g = '';
  ds.forEach((d, i) => {
    const r = d * s / 2, cx = x + r, cy = 10 + Math.max(...ds) * s / 2;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#d9a55c" stroke="#8a5a2b" stroke-width="2.5"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${r * 0.88}" fill="#f3dcae" stroke="#8a5a2b" stroke-width="1.5"/>`;
    // woven strips: evenly spaced chords both ways, inside the rim
    const q = r * 0.88, n = Math.max(3, Math.round(q / 9));
    for (let k = 1 - n; k < n; k++) {
      const o = k * q / n, h = Math.sqrt(q * q - o * o);
      g += `<path d="M${(cx + o).toFixed(1)} ${(cy - h).toFixed(1)} V${(cy + h).toFixed(1)} M${(cx - h).toFixed(1)} ${(cy + o).toFixed(1)} H${(cx + h).toFixed(1)}" stroke="#c08a45" stroke-width="1.4" opacity=".75"/>`;
    }
    g += T(cx, H - 8, names ? names[i] : `${d} cm`, { size: 14 });
    x += 2 * r + gap;
  });
  const W = x - gap + 10;
  return svg(`0 0 ${W} ${H}`, g, label || `Round bamboo trays drawn to scale with diameters ${ds.join(' cm, ')} cm`, `style="max-width:${Math.min(W, 440)}px"`);
}
// a tray with a rim ring of width c (cm), diameter d
function rimTray(d, c, { s = 6 } = {}) {
  const r = d * s / 2, cx = r + 10, cy = r + 10;
  const g = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#c98f4e" stroke="#8a5a2b" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r - c * s}" fill="#f3dcae" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 4"/>`
    + `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${INK}" stroke-width="2"/>` + T(cx + r / 2, cy - 8, `${d / 2} cm`, { size: 13 })
    + T(cx, cy + r + 24, `rim ${c} cm wide`, { size: 13 });
  return svg(`0 0 ${2 * r + 20} ${2 * r + 36}`, g, `A round tray of diameter ${d} cm with a rim ${c} cm wide around the edge`, `style="max-width:${Math.min(2 * r + 20, 240)}px"`);
}

// ---------- t19 · Give the repeated part a name ----------
const t19 = {
  id: 'p6t19',
  title: 'Give the Repeated Part a Name',
  intro: 'Some sums look scary because the numbers are huge or the same chunk keeps appearing. Give that chunk a <b>letter</b>, let the algebra tidy itself up, and the answer often falls out with almost no calculating.',
  skills: ['Spot the repeated part', 'Nearly equal numbers', 'Fractions inside fractions'],
  explore: {
    setup: 'Anou\'s calculator shows "Error" when he tries to compare<br><b>A</b> = 123 456 789 × 987 654 322 and <b>B</b> = 123 456 790 × 987 654 321.<br>Which is bigger, and by how much?',
    art: () => svg('0 0 340 200', `<rect x="8" y="8" width="324" height="184" rx="16" fill="#fff8e6" stroke="${INK}" stroke-width="2.5"/>`
      + T(170, 52, 'A = 123 456 789 × 987 654 322', { size: 15 }) + T(170, 84, 'B = 123 456 790 × 987 654 321', { size: 15 })
      + T(170, 124, 'a × b + a', { size: 18, fill: '#2f6fd6', weight: 700 }) + T(170, 160, 'a × b + b', { size: 18, fill: '#b8432f', weight: 700 }),
      'Two long products A and B, rewritten as a times b plus a, and a times b plus b', 'style="max-width:340px"'),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The numbers are too long for my calculator. And they look almost the same!' },
      { who: 'leo', mood: 'teach', text: 'That\'s the clue. Let <b>a</b> = 123 456 789 and <b>b</b> = 987 654 321. Then 123 456 790 is a + 1, and 987 654 322 is b + 1.' },
      { who: 'aisyah', text: 'So A = a × (b + 1) = a × b + <b>a</b>, and B = (a + 1) × b = a × b + <b>b</b>.' },
      { who: 'leo', mood: 'think', text: 'Both have the same big part, a × b. We never need to work it out! The difference is just B − A = b − a.' },
      { who: 'chloe', mood: 'happy', text: 'b − a = 987 654 321 − 123 456 789 = <b>864 197 532</b>. So <b>B</b> is bigger by 864 197 532.' },
      { who: 'arjun', mood: 'think', text: 'It works for repeated fractions too. In (1 + x) × (x + ' + F(1, 5) + ') − (1 + x + ' + F(1, 5) + ') × x, where x is a long sum, everything with x cancels and only ' + F(1, 5) + ' is left!' },
    ],
  },
  keys: [
    { title: 'Spot the repeat', text: 'Look for a chunk that appears more than once, such as ' + F(1, 2) + ' + ' + F(1, 3) + ' + ' + F(1, 4) + '. Call it x and rewrite.' },
    { title: 'Nearly equal numbers', text: 'If numbers differ by 1 (or by a small amount), call the smaller one a and write the other as a + 1.' },
    { title: 'Let the big part cancel', text: 'Expand both sides. The big products (a × b, x × x) usually appear on both sides and cancel, so you never need to calculate them.' },
    { title: 'Fractions inside fractions', text: 'Work from the bottom up. ' + F(1, 'a + ' + F(1, 'b')) + ': first find a + ' + F(1, 'b') + ', then turn it upside down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Calculate without a calculator.<br>24 681 × 4682 − 4681 × 24 682',
      template: '{0}', blanks: [{ answer: 20000 }],
      hint: 'Let a = 4681 and b = 24 681. Then 4682 = a + 1 and 24 682 = b + 1.',
      solution: ['b × (a + 1) − a × (b + 1) = ab + b − ab − a = b − a', '24 681 − 4681 = <b>20 000</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Let x = ' + F(1, 2) + ' + ' + F(1, 3) + ' + ' + F(1, 4) + '. Calculate<br>(1 + x) × (x + ' + F(1, 5) + ') − (1 + x + ' + F(1, 5) + ') × x',
      template: '{f:0,1}', blanks: [{ answer: 1, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'Expand both brackets. x × x appears on both sides; so does x.',
      solution: ['(1 + x)(x + ' + F(1, 5) + ') = x + ' + F(1, 5) + ' + x × x + ' + F(1, 5) + 'x', '(1 + x + ' + F(1, 5) + ') × x = x + x × x + ' + F(1, 5) + 'x', 'Difference: <b>' + F(1, 5) + '</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A = 2025 × 2028 and B = 2026 × 2027. Which is bigger, and by how much?',
      template: 'B − A = {0}', blanks: [{ answer: 2 }],
      hint: 'Let a = 2025. Then A = a × (a + 3) and B = (a + 1) × (a + 2).',
      solution: ['A = a × a + 3a', 'B = a × a + 3a + 2', 'B − A = <b>2</b>, so B is bigger.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Simplify. Work from the bottom up.<br>' + CF([1, 2, 3]),
      template: '{f:0,1}', blanks: [{ answer: 7, label: 'numerator' }, { answer: 10, label: 'denominator' }],
      hint: '2 + ' + F(1, 3) + ' = ' + F(7, 3) + '. Then 1 ÷ ' + F(7, 3) + ' = ' + F(3, 7) + '.',
      solution: ['2 + ' + F(1, 3) + ' = ' + F(7, 3), '1 + ' + F(3, 7) + ' = ' + F(10, 7), '1 ÷ ' + F(10, 7) + ' = <b>' + F(7, 10) + '</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Name the repeated part, then calculate.<br>(1 + 0.23 + 0.34) × (0.23 + 0.34 + 0.65) − (1 + 0.23 + 0.34 + 0.65) × (0.23 + 0.34)',
      template: '{0}', blanks: [{ answer: 0.65 }],
      hint: 'Let x = 0.23 + 0.34. The question becomes (1 + x)(x + 0.65) − (1 + x + 0.65) × x.',
      solution: ['(1 + x)(x + 0.65) = x + 0.65 + x × x + 0.65x', '(1 + x + 0.65) × x = x + x × x + 0.65x', 'Difference: <b>0.65</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Calculate 98 765 × 98 765 − 98 764 × 98 766.',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'Let a = 98 765. Then the other two numbers are a − 1 and a + 1.',
      solution: ['(a − 1) × (a + 1) = a × a + a − a − 1 = a × a − 1', 'a × a − (a × a − 1) = <b>1</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'a, b and c are whole numbers, and<br>' + W(F(1, 'a + ' + F(1, 'b + ' + F(1, 'c'))) + ' = ' + F(10, 43)) + '<br>Find a, b and c.',
      template: 'a = {0}<br>b = {1}<br>c = {2}', blanks: [{ answer: 4, label: 'a' }, { answer: 3, label: 'b' }, { answer: 3, label: 'c' }],
      hint: 'Turn both sides upside down: a + (…) = ' + F(43, 10) + ' = 4 + ' + F(3, 10) + '.',
      solution: ['a + ' + F(1, 'b + ' + F(1, 'c')) + ' = ' + F(43, 10) + ' = 4 + ' + F(3, 10) + ', so <b>a = 4</b>', F(1, 'b + ' + F(1, 'c')) + ' = ' + F(3, 10) + ', so b + ' + F(1, 'c') + ' = ' + F(10, 3) + ' = 3 + ' + F(1, 3), '<b>b = 3</b> and <b>c = 3</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Simplify<br>' + CF([1, '1', '1', '1 + 1']),
      template: '{f:0,1}', blanks: [{ answer: 5, label: 'numerator' }, { answer: 8, label: 'denominator' }],
      hint: 'Start at the bottom: 1 + 1 = 2. Then 1 + ' + F(1, 2) + ', and so on. Watch the numbers that appear!',
      solution: ['1 + 1 = 2', '1 + ' + F(1, 2) + ' = ' + F(3, 2), '1 + ' + F(2, 3) + ' = ' + F(5, 3), '1 + ' + F(3, 5) + ' = ' + F(8, 5), '1 ÷ ' + F(8, 5) + ' = <b>' + F(5, 8) + '</b>. (1, 2, 3, 5, 8: the Fibonacci numbers!)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Find x.<br>1 + ' + CF([1, 2, 'x']) + ' = 1.7',
      template: 'x = {0}', blanks: [{ answer: 3 }],
      hint: 'Peel off one layer at a time. ' + CF([1, 2, 'x']) + ' = 0.7 = ' + F(7, 10) + ', so 1 + ' + F(1, '2 + ' + F(1, 'x')) + ' = ' + F(10, 7) + '.',
      solution: [CF([1, 2, 'x']) + ' = ' + F(7, 10) + ', so 1 + ' + F(1, '2 + ' + F(1, 'x')) + ' = ' + F(10, 7), F(1, '2 + ' + F(1, 'x')) + ' = ' + F(3, 7) + ', so 2 + ' + F(1, 'x') + ' = ' + F(7, 3), F(1, 'x') + ' = ' + F(1, 3) + ', so <b>x = 3</b>'] },
  ],
  adult: '<b>Lao curriculum link:</b> Beyond primary: usually M1 or later. It builds on the rules of calculation and expressions with letters (Grade 4) and on dividing fractions (Grade 5). Letting a letter stand for a repeated chunk (substitution) and multiplying out a(b + 1) are lower-secondary ideas.<br><b>Common mistakes:</b> trying to multiply the huge numbers anyway; forgetting a term when multiplying out (a + 1)(b) = ab + b, not ab + 1; working a fraction-inside-a-fraction from the top instead of the bottom.<br><b>Tip:</b> check the idea on small numbers first. For 12 × 35 − 13 × 34, let a = 12 and b = 34: a × (b + 1) − (a + 1) × b = a − b = −22. Check: 420 − 442 = −22 ✓',
};

// ---------- L3 · Bamboo tray sizes ----------
const L3 = {
  id: 'p6L3',
  title: 'One Big Tray or Two Small Ones?',
  intro: 'A basket maker sells round bamboo trays for drying chillies in the sun: "one large or two medium, same price". Which gives more room? The answer depends on <b>area</b>, not diameter, and a letter for the diameter shows why doubling the size gives <b>four times</b> as much.',
  skills: ['Area of a circle', 'Scale and area', 'Best value'],
  art: () => trays([26, 20, 14], { s: 4, names: ['large', 'medium', 'small'], label: 'Three round bamboo trays drawn to scale: large, medium and small' }),
  explore: {
    setup: 'Mai\'s class grows chillies and wants to dry them in the sun. At the market in Phonsavan, a basket maker offers <b>one 30 cm tray</b> (measured across) or <b>two 20 cm trays</b>, both for <b>60,000 kip</b>. Which gives more room for chillies?',
    art: () => trays([30, 20, 20], { s: 4 }),
    steps: [
      { who: 'arjun', text: 'Two trays: 20 + 20 = 40 cm. That\'s more than 30 cm, so two trays win!' },
      { who: 'leo', mood: 'think', text: 'Careful! The chillies spread over the <b>area</b>, not the width. Area of a circle = π × radius × radius.' },
      { who: 'aisyah', text: 'Big tray: radius 15 cm, area = π × 15 × 15 = <b>225π</b> cm². Each small one: radius 10 cm, area = 100π cm², so two make <b>200π</b> cm².' },
      { who: 'chloe', mood: 'happy', text: 'The one big tray gives more: 225π − 200π = 25π ≈ 78.5 cm² extra, exactly the area of a little 10 cm tray.' },
      { who: 'weiming', mood: 'think', text: 'Is there a rule? What if the big tray is <b>twice</b> as wide as the small one?' },
      { who: 'leo', mood: 'teach', text: 'Let the small diameter be <b>d</b>. Small area = π × (d ÷ 2) × (d ÷ 2) = π × d × d ÷ 4. The big diameter is 2d, so its area = π × d × d. That\'s <b>4 times</b> as much, whatever d is!',
        art: () => trays([24, 12, 12, 12, 12], { s: 3.2, names: ['2d', 'd', 'd', 'd', 'd'], label: 'One tray of diameter 2d next to four trays of diameter d; they have the same total area' }) },
    ],
  },
  keys: [
    { title: 'Area, not width', text: 'Area of a circle = π × r × r, where r is the radius (half the diameter). Compare areas to compare amounts.' },
    { title: 'Scale rule', text: 'Make a circle k times as wide and its area becomes k × k times as big: twice as wide → 4 times the area; 3 times as wide → 9 times.' },
    { title: 'Keep π as π', text: 'When comparing, leave π in the answer (225π vs 200π). It is the same in every circle, so it doesn\'t change which is bigger.' },
    { title: 'Best value', text: 'Compare price ÷ area (kip per cm²), or area ÷ price (cm² per 1,000 kip).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A round bamboo tray has diameter <b>20 cm</b>, and another has diameter <b>10 cm</b>. The big one has how many times the area of the small one?',
      art: trays([20, 10], { s: 5 }),
      template: '{0} times', blanks: [{ answer: 4 }],
      hint: 'Twice as wide.',
      solution: ['Areas: π × 10 × 10 = 100π and π × 5 × 5 = 25π', '100π ÷ 25π = <b>4</b> times'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'If the diameter of a round tray is made <b>3 times</b> as long, its area becomes how many times as big?',
      template: '{0} times', blanks: [{ answer: 9 }],
      hint: 'Use d for the old diameter and 3d for the new one.',
      solution: ['The radius is 3 times as long, and area uses radius × radius.', '3 × 3 = <b>9</b> times'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the area of a round tray <b>20 cm</b> across. Take π = 3.14.',
      template: '{0} cm²', blanks: [{ answer: 314 }],
      hint: 'The radius is 10 cm.',
      solution: ['3.14 × 10 × 10 = <b>314 cm²</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>10 cm</b> trays have the same total area as one <b>30 cm</b> tray?',
      template: '{0} trays', blanks: [{ answer: 9 }],
      hint: 'The big one is 3 times as wide.',
      solution: ['3 times as wide → 3 × 3 = 9 times the area', '<b>9</b> trays'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Deal P: one <b>24 cm</b> tray for <b>36,000 kip</b>. Deal Q: three <b>12 cm</b> trays for <b>30,000 kip</b>. Which deal gives more tray area for each 1,000 kip?',
      options: ['Deal P', 'Deal Q', 'They are the same'], answer: [0],
      hint: 'Find the total area (leave π in), then area ÷ price.',
      solution: ['P: π × 12 × 12 = 144π cm² for 36,000 kip (36 lots of 1,000 kip) → 4π cm² per 1,000 kip', 'Q: 3 × π × 6 × 6 = 108π cm² for 30,000 kip (30 lots of 1,000 kip) → 3.6π cm² per 1,000 kip', '<b>Deal P</b> gives more room for the money.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Aunt Noy dries sliced bananas on trays. How much more area does one <b>32 cm</b> tray have than two <b>20 cm</b> trays? Take π = 3.14.',
      art: trays([32, 20, 20], { s: 3.5 }),
      template: '{0} cm²', blanks: [{ answer: 175.84 }],
      hint: 'Big: π × 16 × 16. Two small: 2 × π × 10 × 10.',
      solution: ['256π − 200π = 56π', '56 × 3.14 = <b>175.84 cm²</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A new round tray is <b>1.5 times</b> as wide as the old one. Its area is how many times as big?',
      template: '{0} times', blanks: [{ answer: 2.25 }],
      hint: 'Multiply the scale by itself.',
      solution: ['1.5 × 1.5 = <b>2.25</b> times'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The outer <b>2 cm</b> ring of every tray is its thick rim. What fraction of the whole tray is rim for a <b>20 cm</b> tray, and for a <b>40 cm</b> tray? Give each in its simplest form.',
      art: rimTray(20, 2),
      template: '20 cm tray: {f:0,1} &nbsp;&nbsp; 40 cm tray: {f:2,3}', blanks: [{ answer: 9, label: '20 cm numerator' }, { answer: 25, label: '20 cm denominator' }, { answer: 19, label: '40 cm numerator' }, { answer: 100, label: '40 cm denominator' }],
      hint: 'Rim = whole circle − inner circle. For the 20 cm tray the radii are 10 cm and 8 cm. π cancels when you divide.',
      solution: ['20 cm: (10 × 10 − 8 × 8)π ÷ (10 × 10)π = 36 ÷ 100 = <b>' + F(9, 25) + '</b>', '40 cm: (20 × 20 − 18 × 18) ÷ (20 × 20) = 76 ÷ 400 = <b>' + F(19, 100) + '</b>', 'The bigger tray has a much smaller share of rim!'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A round tray just fits inside a square box, touching all four sides. What percentage of the bottom of the box does the tray cover? Take π = 3.14.',
      template: '{0} %', blanks: [{ answer: 78.5 }],
      hint: 'Let the side of the box be 2r. The tray has radius r.',
      solution: ['Box: 2r × 2r = 4 × r × r', 'Tray: 3.14 × r × r', '3.14 ÷ 4 = 0.785 = <b>78.5%</b>, whatever the size of the box!'] },
  ],
  adult: '<b>Lao curriculum link:</b> Partly within the primary programme: circles (centre, radius, diameter) are met in Grade 3, and the circumference and area of a circle with π ≈ 3.14 and enlarging shapes are Grade 5 units, so pupils already know area = r × r × 3.14. The rule that scaling lengths by k scales area by k × k is Enrichment; here pupils discover it by letting the diameter be d, which links to the "let a part be unknown" idea of this unit. Price comparison links to ratio and percentages (Grade 5).<br><b>Common mistakes:</b> adding diameters to compare amounts; using the diameter instead of the radius in π × r × r; thinking twice as wide means twice as much.<br><b>Tip:</b> look for circles at home: trays, plates, pot lids. Measure two of them across, and let your child guess how many times bigger one is before working it out.',
};

export default { p6t19: t19, p6L3: L3 };
