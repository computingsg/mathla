// P2 Unit 1 · Number Sense — original content, Lao context.
// Topic: odd and even numbers (pairing, odd/even rules, flipping and switching).
import { svg, T, INK } from './draw.js';

// sticks laid out in pairs: n sticks, paired two by two; an odd one left over is shown in coral
export function sticks(n, { label = '' } = {}) {
  const pairs = Math.floor(n / 2), left = n % 2, gw = 34, W = (pairs + left) * gw + 16;
  let g = '';
  for (let p = 0; p < pairs; p++) {
    const x = 12 + p * gw;
    g += `<rect x="${x}" y="10" width="6" height="54" rx="3" fill="#c98b4a" stroke="${INK}" stroke-width="1.4"/><rect x="${x + 11}" y="10" width="6" height="54" rx="3" fill="#c98b4a" stroke="${INK}" stroke-width="1.4"/>`;
    g += `<path d="M${x - 3} 70 Q${x + 9} 78 ${x + 20} 70" fill="none" stroke="#5f9d50" stroke-width="2"/>`;
  }
  if (left) g += `<rect x="${12 + pairs * gw + 5}" y="10" width="6" height="54" rx="3" fill="#cf5a42" stroke="${INK}" stroke-width="1.4"/>`;
  return svg(`0 0 ${W} 82`, g, label || `${n} chopsticks put into ${pairs} pairs${left ? ' with 1 left over' : ''}`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a cup that is turned over k times: shows start and end positions
function cupFlip(k, { label = '' } = {}) {
  const cup = (x, up) => up
    ? `<path d="M${x} 20 h40 l-6 44 h-28 z" fill="#4a86c0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
    : `<path d="M${x + 6} 20 h28 l6 44 h-40 z" fill="#4a86c0" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  const g = cup(14, false) + T(34, 84, 'start', { size: 12 }) +
    `<path d="M66 42 H196 m-8 -6 l8 6 l-8 6" fill="none" stroke="#cf5a42" stroke-width="2.5" stroke-linecap="round"/>` + T(131, 32, `turned over ${k} times`, { size: 12, fill: '#cf5a42' }) +
    `<rect x="208" y="20" width="40" height="44" rx="6" fill="#fbefcf" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>` + T(228, 50, '?', { size: 22, font: 'Bree Serif, sans-serif' }) + T(228, 84, 'end', { size: 12 });
  return svg('0 0 262 92', g, label || `A cup that starts upside down and is turned over ${k} times`, 'style="max-width:300px"');
}

// ---------- t01 · Odd and even numbers ----------
const t01 = {
  id: 'p2t01',
  title: 'Odd and Even Numbers',
  intro: 'A number is <b>even</b> if you can put that many things into <b>pairs</b> with none left over: 2, 4, 6, 8, 10, … A number is <b>odd</b> if there is always <b>1 left over</b>: 1, 3, 5, 7, 9, … To check a big number, look at its <b>ones digit</b>.',
  skills: ['Pair them up', 'Look at the ones digit', 'Odd and even rules'],
  explore: {
    setup: 'Anou\'s family is having foe for dinner, and he is setting the table. He finds <b>11</b> chopsticks in the drawer. Can he give every person a <b>pair</b>?',
    art: () => sticks(11, { label: '11 chopsticks: 5 pairs with 1 chopstick left over' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '11 is a lot of chopsticks. Surely that\'s enough?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s pair them up, two by two. 2, 4, 6, 8, 10… that\'s <b>5 pairs</b>, and there is <b>1</b> chopstick left over.' },
      { who: 'aisyah', text: 'So 11 is an <b>odd</b> number. Five people get a pair, but the last chopstick has no partner.' },
      { who: 'leo', mood: 'teach', text: 'Even numbers end in <b>0, 2, 4, 6 or 8</b>. Odd numbers end in <b>1, 3, 5, 7 or 9</b>. So 46 is even and 83 is odd. You only need the ones digit!' },
      { who: 'chloe', mood: 'happy', text: 'And here\'s a trick: <b>odd + odd = even</b>. Two left-over chopsticks make a new pair!' },
    ],
  },
  keys: [
    { title: 'Even', text: 'Can be shared into pairs with none left over. Ends in 0, 2, 4, 6 or 8.' },
    { title: 'Odd', text: 'Always 1 left over when you make pairs. Ends in 1, 3, 5, 7 or 9.' },
    { title: 'Adding', text: 'even + even = even, odd + odd = even, odd + even = odd.' },
    { title: 'Flipping', text: 'Turn something over an even number of times and it is back where it started.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'On sports day, pupils with an <b>even</b> number on their shirt join the blue team. Which numbers are in the blue team? Choose all of them.',
      options: ['24', '37', '50', '63', '88'], answer: [0, 2, 4],
      hint: 'Look at the ones digit. Is it 0, 2, 4, 6 or 8?',
      solution: ['24 ends in 4, 50 ends in 0 and 88 ends in 8: they are even.', '37 and 63 end in 7 and 3: they are odd.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mornings are cold in Luang Namtha in December, so Seng looks for his warm socks. He finds <b>15</b> socks and puts them into pairs.',
      art: sticks(15, { label: '15 sticks standing for socks: 7 pairs with 1 left over' }),
      template: '{0} pairs and {1} left over', blanks: [{ answer: 7 }, { answer: 1 }],
      hint: 'Count in twos: 2, 4, 6, … up to 14.', solution: ['14 socks make 7 pairs.', '15 − 14 = 1 sock is left over. So 15 is odd.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What is the <b>biggest</b> 2-digit odd number?',
      template: '{0}', blanks: [{ answer: 99 }],
      hint: 'The biggest 2-digit number is 99. Is it odd?', solution: ['99 ends in 9, so it is odd. It is the biggest 2-digit number, so the answer is <b>99</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Dao adds two <b>odd</b> numbers. What kind of number does she get?',
      options: ['Always odd', 'Always even', 'Sometimes odd, sometimes even'], answer: 1,
      hint: 'Try 3 + 5 and 7 + 9. Think of the two left-over chopsticks.',
      solution: ['3 + 5 = 8 and 7 + 9 = 16.', 'Each odd number has 1 left over. The two left-over ones make a new pair, so the answer is <b>always even</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The houses along a village road are numbered from <b>1</b> to <b>25</b>. How many houses have an <b>odd</b> number?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: '1, 3, 5, … 25. Pair each odd number with the even number just after it.',
      solution: ['1 to 24 has 12 odd and 12 even numbers.', '25 is odd too, so 12 + 1 = <b>13</b> houses have an odd number.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'The string of lights on the school stage for Children\'s Day is <b>off</b>. Mai presses the switch <b>9</b> times. Are the lights on or off now?',
      options: ['On', 'Off'], answer: 0,
      hint: 'Press 1: on. Press 2: off. Press 3: on. What happens on odd presses?',
      solution: ['After an odd number of presses the lights are on; after an even number they are off.', '9 is odd, so the lights are <b>on</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'A cup stands <b>upside down</b> on the table. <b>27</b> pupils each turn it over once. How is the cup at the end?',
      art: cupFlip(27),
      options: ['Upside down', 'The right way up'], answer: 1,
      hint: 'After 1 turn it is the right way up. After 2 turns it is upside down again.',
      solution: ['Every 2 turns bring it back to the start.', '27 is odd: 26 turns bring it back to upside down, and 1 more turn makes it <b>the right way up</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Anou adds <b>three</b> odd numbers together. Can his answer be <b>20</b>?',
      options: ['Yes', 'No'], answer: 1,
      hint: 'odd + odd = even. Then add one more odd number.',
      solution: ['The first two odd numbers make an even number.', 'Even + odd = odd. So three odd numbers always add up to an odd number, and 20 is even: <b>no</b>.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Mai has five number cards: <b>1, 2, 3, 4, 5</b>. Can she split them into two groups with the <b>same total</b>?',
      options: ['Yes', 'No'], answer: 1,
      hint: 'Two equal totals add up to an even number. What do all five cards add up to?',
      solution: ['1 + 2 + 3 + 4 + 5 = 15.', 'Two equal totals would make an even number (like 7 + 7 or 8 + 8). 15 is odd, so it is <b>not possible</b>.'] },
  ],
  adult: '<b>Lao curriculum link:</b> even numbers (ຈຳນວນຄູ່) and odd numbers (ຈຳນວນຄີກ) come much later in the Lao textbooks, close to the Grade 4 unit on multiples and factors. For Grade 2 this is enrichment, built on counting in twos and the 2 times table (Grade 2, multiplication tables).<br><b>Common mistakes:</b> looking at the tens digit instead of the ones digit; thinking that adding two odd numbers gives an odd number.<br><b>Tip:</b> pair up real objects (socks, chopsticks, flip-flops at the door) before moving to the ones-digit rule.',
};

export default { p2t01: t01 };
