// Units a pupil may type after (or, for ₭, before) a number, in English or Lao.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// Adapted from mathsg: kip and thousand kip, Lao unit words, Lao digits and Lao counting words.
import { loDigits } from './format.js';
import { t } from './i18n.js?v=20261224c';

export const UNITS = {
  kip: ['kip', 'lak', '₭', 'ກີບ'], 'thousand kip': ['thousand kip', 'ພັນກີບ', 'ພັນ ກີບ'], '%': ['%', 'percent', 'per cent', 'ສ່ວນຮ້ອຍ', 'ເປີເຊັນ'],
  mm: ['mm', 'millimetre', 'millimetres', 'ມິນລີແມັດ', 'ມິລີແມັດ'], cm: ['cm', 'centimetre', 'centimetres', 'ຊັງຕີແມັດ', 'ຊຕມ', 'ຊມ'], dm: ['dm'],
  m: ['m', 'metre', 'metres', 'meter', 'meters', 'ແມັດ'], km: ['km', 'kilometre', 'kilometres', 'ກິໂລແມັດ', 'ກມ'],
  'mm²': ['mm²'], 'cm²': ['cm²', 'ຊັງຕີແມັດກາເຣ'], 'dm²': ['dm²'], 'm²': ['m²', 'ແມັດກາເຣ'], 'km²': ['km²', 'ກິໂລແມັດກາເຣ'], 'cm³': ['cm³', 'ຊັງຕີແມັດກ້ອນ'], 'm³': ['m³', 'ແມັດກ້ອນ'],
  g: ['g', 'gram', 'grams', 'ກຣາມ', 'ກຼາມ'], kg: ['kg', 'kilo', 'kilos', 'kilogram', 'kilograms', 'ກິໂລກຣາມ', 'ກິໂລກຼາມ', 'ກິໂລ'],
  ml: ['ml', 'millilitre', 'millilitres', 'ມິນລີລິດ', 'ມິລິລິດ'], dl: ['dl'], l: ['l', 'litre', 'litres', 'ລິດ'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'ວິນາທີ', 'ວິ'], min: ['min', 'mins', 'minute', 'minutes', 'ນາທີ'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'ຊົ່ວໂມງ', 'ຊມ.', 'ໂມງ'],
  days: ['day', 'days', 'ມື້', 'ວັນ'], weeks: ['week', 'weeks', 'ອາທິດ'], months: ['month', 'months', 'ເດືອນ'], years: ['year', 'years', 'ປີ'],
  'km/h': ['km/h', 'kmh', 'kph', 'km/ຊົ່ວໂມງ', 'ກິໂລແມັດ/ຊົ່ວໂມງ'], 'm/s': ['m/s', 'm/ວິນາທີ', 'ແມັດ/ວິນາທີ'], 'm/min': ['m/min', 'm/ນາທີ', 'ແມັດ/ນາທີ'],
  '°': ['°', 'degree', 'degrees', 'ອົງສາ'], '°c': ['°c'],
};
const MONEY_BEFORE = /^([-−–]?)\s*₭\s*/;
// "30 ພັນ", "35k", "3 ໝື່ນ" and "2 ລ້ານ", with or without the word for kip.
const TIMES = { k: 1e3, thousand: 1e3, 'ພັນ': 1e3, 'ໝື່ນ': 1e4, 'ຫມື່ນ': 1e4, 'ແສນ': 1e5, million: 1e6, 'ລ້ານ': 1e6 };
const BIG = new RegExp(`^(${Object.keys(TIMES).join('|')})\\s*(kip|lak|₭|ກີບ)?$`);
// Lao counting words (classifiers). Several can suit one noun, and Lao puts no space after them, so any of them may follow a number.
const COUNT = /^(?:ໜ່ວຍ|ຫນ່ວຍ|ໂຕ|ຄົນ|ຫົວ|ໃບ|ຄັນ|ລຳ|ຕົ້ນ|ຫຼັງ|ຫລັງ|ກ້ອນ|ອັນ|ຖົງ|ກະຕ່າ|ກະຖາງ|ຈອກ|ຖ້ວຍ|ເທື່ອ|ວິທີ|ແບບ|ທາງ|ເສັ້ນ|ຮູບ|ດວງ|ດອກ|ຊິ້ນ|ຕ່ອນ|ທ່ອນ|ມັດ|ຫໍ່|ກ່ອງ|ແກ້ວ|ຕຸກ|ຂວດ|ແຖວ|ຖັນ|ຊັ້ນ|ຂັ້ນ|ຮອບ|ຄູ່|ກຸ່ມ|ທີມ|ນັດ|ຄັ້ງ|ຕົວ|ຈຸດ|ຂ້າງ|ຈອມ|ໜ້າ|ບ່ອນ|ຫ້ອງ|ຕອນ|ສ່ວນ|ຄະແນນ|ດ້າມ|ກ້ານ|ໝາກ|ໂຍດ|ເມັດ|ຜືນ|ແຜ່ນ|ຄຳ|ປ່ອງ|ຈຳນວນ|ບາດ|ຂໍ້)/;
const SHOW = { 'thousand kip': 'thousand kip', kip: 'kip', l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years' };
export const UNIT_WORDS = Object.values(SHOW); // each one needs Lao in i18n.js, apart from the symbols
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const NAMES = [...ALIAS.keys()].filter(n => n !== 'ວິ' && n !== 'ສ່ວນຮ້ອຍ').sort((a, b) => b.length - a.length); // ວິ also begins ວິທີ (way), and ສ່ວນຮ້ອຍ is hundredths as well as per cent
const LAO = /[\u0E80-\u0EFF]/;
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([ckmd]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([ckmd]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([ckmd]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z\u0E80-\u0EFF])/g, '/');
// The unit that the text after a box begins with. Lao does not put spaces between words; English does.
function leadingUnit(after) {
  const s = tidy(after).trim();
  return /^s(?![a-z])/i.test(after) ? '' : // "five {0}s" is a plural, not seconds
    ALIAS.get(NAMES.find(n => s.startsWith(n) && (LAO.test(n) || !/^[a-z²³/]/.test(s.slice(n.length))))) || '';
}

// "30 cm" -> { num: '30', unit: 'cm' }   "₭30 000" -> { num: '30 000', unit: 'kip' }   "8 tins" -> { num: '8', word: 'tins' }
// "30 ພັນກີບ" -> { num: '30', unit: 'kip', times: 1000 }   Lao digits come back as 0–9.
export function splitUnit(raw) {
  let s = tidy(loDigits(raw).trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = 'kip'; s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '', times: 1 };
  const tail = m[2].trim(), word = tail.replace(/[\s.]+$/, ''), big = word.match(BIG);
  if (big) return { num: m[1], unit: unit || big[2] ? 'kip' : '', word: '', times: TIMES[big[1]], tail: word };
  const known = ALIAS.get(tail) || ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word, times: 1 };
  return { num: m[1], unit: known || '', word: known ? '' : word, times: 1, tail: word };
}
// What the typed amount is in the unit of the box: "30 000 ກີບ" is 30 in a box marked "thousand kip".
export function scale(typed, box) {
  if (box?.unit === 'thousand kip') return typed.unit === 'kip' || typed.times > 1 ? typed.times / 1000 : 1;
  return typed.times;
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((k, j) => {
    const prevEnd = j ? toks[j - 1].index + toks[j - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, k.index));
    const after = plain(tpl.slice(k.index + k[0].length, toks[j + 1]?.index ?? tpl.length)).split('\n')[0].replace(/^\s{2,}\p{L}\s*[=:].*$/u, ''); // "f = {0}   g = {1}": g names the next box, and so does the next line
    const unit = /₭\s*$/.test(before) ? 'kip' : leadingUnit(after);
    for (const i of k[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  const counts = COUNT.test(typed.word || '');
  if (!box) return typed.word && !counts ? 'word' : '';
  const one = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u)[0].replace(/s$/, '');
  if (!box.unit && typed.tail && one(typed.tail) && one(typed.tail) === one(box.after || '')) return ''; // the words printed after the box
  if (typed.word) {
    if (one(typed.word) && one(typed.word) === one(box.after || '')) return '';
    return !counts ? 'word' : box.unit ? 'unit' : '';
  }
  if (typed.times > 1 && !/^(thousand )?kip$/.test(box.unit) && box.unit) return 'unit';
  if (typed.unit === 'kip' && box.unit === 'thousand kip') return '';
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
