// Language: English (default) or Lao.
//  - The choice is kept in localStorage ('lamt-lang'); ?lang=lo or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Lao version of a UI string in Lao mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/lo/catalog.json (English → Lao), applied once at startup.
//  - Topic content: js/i18n/lo/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Lao]; a stale or missing entry leaves the English in place.
import { labelTopic } from './labels.js?v=20261229a';
import { walk, hash } from './walk.js';

const KEY = 'lamt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'lo' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'lo' ? 'lo' : 'en';
}
export const LANG = detect();
export const isLo = LANG === 'lo';
if (browser) document.documentElement.lang = isLo ? 'lo' : 'en';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isLo && LO[s] !== undefined ? LO[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Khaen the saola calf', 'Khaen and friends', 'Khaen the saola calf and friends beside the Mekong'];
export function artLabel(html) {
  if (!isLo) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${LO[s]}"`).split(`<title>${s}</title>`).join(`<title>${LO[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isLo) return;
  let d;
  try { const r = await fetch('i18n/lo/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/lo/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const loadLabels = () => (files.labels ||= fetch('js/i18n/lo/labels.json')
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isLo || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Lao into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isLo || done.has(id)) return;
  const [topic, map, labels] = await Promise.all([loading, loadWords(id), loadLabels()]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  labelTopic(topic, labels);
  done.add(id);
}

// ---------- the Lao dictionary for the site shell ----------
export const LO = {
  // top bar, footer, levels
  'Skip to content': 'ຂ້າມໄປຫາເນື້ອໃນ',
  'Lao Maths Thinkers home': 'ໜ້າຫຼັກ Lao Maths Thinkers',
  'Home': 'ໜ້າຫຼັກ',
  'My Stars': 'ດາວຂອງຂ້ອຍ',
  'For Adults': 'ພໍ່ແມ່ ແລະ ຄູ',
  'Show Lao digits': 'ສະແດງເປັນເລກລາວ',
  'Show digits as 1, 2, 3': 'ສະແດງເປັນເລກ 1, 2, 3',
  'Grade 1 to 6': 'ປ.1 ຫາ ມ.1',
  'Grade 1': 'ປ.1', 'Grade 2': 'ປ.2', 'Grade 3': 'ປ.3', 'Grade 4': 'ປ.4', 'Grade 5': 'ປ.5', 'Grade 6 (M1)': 'ມ.1',
  'Free maths-thinking practice for children in Laos, from Grade 1 to the first year of lower secondary. The scenes were painted with AI; Khaen the saola calf and every maths diagram are drawn by hand in code.':
    'ບົດຝຶກຄິດຄະນິດສາດ ໂດຍບໍ່ເສຍເງິນ ສຳລັບເດັກໃນປະເທດລາວ ຕັ້ງແຕ່ ປ.1 ຫາ ມ.1. ຮູບແຕ້ມທິວທັດສ້າງດ້ວຍ AI; ແຄນ ລູກເສົາຫຼາ ແລະ ຮູບຄະນິດສາດທຸກຮູບແຕ້ມດ້ວຍລະຫັດ.',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.': 'ດັດແປງຈາກ {0} ຂອງ ComputingSG · ຜົນການຮຽນເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ.',
  'Choose a grade': 'ເລືອກຊັ້ນຮຽນ',
  'All grades': 'ທຸກຊັ້ນຮຽນ',
  'Loading…': 'ກຳລັງໂຫຼດ…',
  'Other countries: {0}': 'ປະເທດອື່ນໆ: {0}',
  'This page did not load. Check the internet connection, then try again.': 'ໂຫຼດໜ້ານີ້ບໍ່ໄດ້. ກະລຸນາກວດເບິ່ງອິນເຕີເນັດ ແລ້ວລອງໃໝ່.',
  'Try again': 'ລອງໃໝ່',
  // lists
  'Coming soon': 'ຈະມີໃນໄວໆນີ້',
  '{0} of 3 stars': '{0} ໃນ 3 ດາວ',
  'Unit {0}': 'ໝວດ {0}',
  'Topic {0}': 'ບົດ {0}',
  'Topic {0}: {1}': 'ບົດ {0}: {1}',
  'Maths in Life': 'ຄະນິດສາດໃນຊີວິດ',
  'Maths Story': 'ນິທານຄະນິດສາດ',
  'Method': 'ວິທີຄິດ',
  'Investigation': 'ສຳຫຼວດ',
  'Challenge': 'ທ້າທາຍ',
  // home
  'Lao Maths Thinkers · Grade 1 to Grade 6': 'Lao Maths Thinkers · ປ.1 ຫາ ມ.1',
  'Think it through, one thread at a time.': 'ຄິດໄປເທື່ອລະເສັ້ນ ຄືກັບຕ່ຳຫູກ.',
  'Maths puzzles and stories from Lao life, for Grade 1 up to the first year of lower secondary. Start on any page you like.':
    'ໂຈດ ແລະ ນິທານຄະນິດສາດຈາກຊີວິດຄົນລາວ ສຳລັບ ປ.1 ຫາ ມ.1. ເລີ່ມຈາກໜ້າໃດກໍໄດ້ທີ່ເຈົ້າມັກ.',
  'Morning on the Mekong: Dao, Anou, Seng and Mai sit on the river bank with a basket of sticky rice, long-tail boats on the water and misty hills behind.':
    'ຍາມເຊົ້າຢູ່ແຄມແມ່ນ້ຳຂອງ: ດາວ, ອານຸ, ແສງ ແລະ ໄມ ນັ່ງຢູ່ຕາຝັ່ງກັບຕິບເຂົ້າໜຽວ, ມີເຮືອຫາງຍາວຢູ່ໃນນ້ຳ ແລະ ພູທີ່ມີໝອກຢູ່ດ້ານຫຼັງ.',
  'Grade': 'ຊັ້ນຮຽນ',
  'Topic': 'ບົດ',
  'Start here →': 'ເລີ່ມບ່ອນນີ້ →',
  'For parents & teachers': 'ສຳລັບພໍ່ແມ່ ແລະ ຄູ',
  '{0} pages': '{0} ໜ້າ',
  'Maths that lives in Laos': 'ຄະນິດສາດທີ່ຢູ່ໃນຊີວິດຄົນລາວ',
  'Music, weaving, boat racing, the river and the railway: each of these pages starts from something real.':
    'ດົນຕີ, ການຕ່ຳຫູກ, ການຊ່ວງເຮືອ, ແມ່ນ້ຳ ແລະ ລົດໄຟ: ແຕ່ລະໜ້າເລີ່ມຈາກສິ່ງທີ່ມີຢູ່ຈິງ.',
  'Meet Khaen': 'ມາຮູ້ຈັກແຄນ',
  'Khaen is a saola, one of the rarest animals on Earth, from the forests of the Annamite mountains. The name comes from the khaen, the Lao bamboo mouth organ. Khaen thinks aloud with four friends: Anou from Vientiane, Dao from Pakse, Seng from Luang Namtha and Mai from Phonsavan.':
    'ແຄນແມ່ນເສົາຫຼາ ເຊິ່ງເປັນສັດທີ່ຫາຍາກທີ່ສຸດຊະນິດໜຶ່ງໃນໂລກ ອາໄສຢູ່ໃນປ່າຂອງສາຍພູຫຼວງ. ຊື່ນີ້ມາຈາກແຄນ ເຄື່ອງດົນຕີທີ່ເຮັດດ້ວຍໄມ້ໄຜ່. ແຄນມັກຄິດອອກສຽງກັບໝູ່ສີ່ຄົນ: ອານຸຈາກວຽງຈັນ, ດາວຈາກປາກເຊ, ແສງຈາກຫຼວງນ້ຳທາ ແລະ ໄມຈາກໂພນສະຫວັນ.',
  // level homes
  'Start with Topic {0} →': 'ເລີ່ມຈາກບົດ {0} →',
  'Khaen the saola calf': 'ແຄນ ລູກເສົາຫຼາ',
  'Khaen and friends': 'ແຄນ ແລະ ໝູ່',
  'Khaen the saola calf and friends beside the Mekong': 'ແຄນ ລູກເສົາຫຼາ ແລະ ໝູ່ ຢູ່ແຄມແມ່ນ້ຳຂອງ',
  'Count, sort and share': 'ນັບ, ແຍກ ແລະ ແບ່ງ',
  'Tens and ones, balances, shapes and first number puzzles, with sticky-rice baskets, ducks and mangoes to count.':
    'ຫຼັກສິບ ແລະ ຫຼັກໜ່ວຍ, ຊິງຊັ່ງ, ຮູບຮ່າງ ແລະ ໂຈດຈຳນວນທຳອິດ ທີ່ມີຕິບເຂົ້າ, ເປັດ ແລະ ໝາກມ່ວງໃຫ້ນັບ.',
  'In the yard of a wooden stilt house, Mai and Anou count mangoes into woven baskets while ducks walk past.':
    'ຢູ່ເດີ່ນເຮືອນໄມ້ເສົາສູງ, ໄມ ແລະ ອານຸ ນັບໝາກມ່ວງໃສ່ກະຕ່າ ໃນຂະນະທີ່ເປັດຍ່າງຜ່ານ.',
  'Spot the pattern': 'ຊອກຫາແບບແຜນ',
  'Odd and even, magic squares, cube puzzles and bar models, from the boat race to the vegetable garden.':
    'ຈຳນວນຄູ່ ແລະ ຄີກ, ຮູບຈະຕຸລັດມະຫັດສະຈັນ, ໂຈດຮູບກ້ອນ ແລະ ແຜນວາດແທ່ງ ຕັ້ງແຕ່ງານຊ່ວງເຮືອຮອດສວນຜັກ.',
  'Dao and Seng look at the repeating pattern on a cloth that a weaver is making on a wooden loom under her house.':
    'ດາວ ແລະ ແສງ ເບິ່ງລາຍທີ່ຊ້ຳກັນເທິງຜືນແພ ທີ່ຊ່າງຕ່ຳຫູກກຳລັງຕ່ຳຢູ່ກີ່ໄມ້ກ້ອງລ່າງເຮືອນ.',
  'Find a clever way': 'ຊອກວິທີສະຫຼາດ',
  'Quick adding and multiplying, catching up, counting without missing any, and planning a route.':
    'ບວກ ແລະ ຄູນໄວ, ການແລ່ນໄລ່ທັນ, ການນັບບໍ່ໃຫ້ຕົກ ແລະ ການວາງແຜນເສັ້ນທາງ.',
  'Seng and Mai compare fruit at a village morning market, with hills in the mist behind the stalls.':
    'ແສງ ແລະ ໄມ ປຽບທຽບໝາກໄມ້ຢູ່ຕະຫຼາດເຊົ້າໃນບ້ານ, ດ້ານຫຼັງຮ້ານມີພູຢູ່ໃນໝອກ.',
  'Think like a detective': 'ຄິດຄືກັບນັກສືບ',
  'Decimals that never stop, angles, boats on the current, logic puzzles and the pigeonhole principle.':
    'ທົດສະນິຍົມທີ່ບໍ່ມີວັນສິ້ນສຸດ, ມຸມ, ເຮືອຕາມກະແສນ້ຳ, ໂຈດເຫດຜົນ ແລະ ຫຼັກການຮັງນົກກາງແກ.',
  'Anou and Dao measure a pole in the shallow water beside a long-tail boat on the Mekong.':
    'ອານຸ ແລະ ດາວ ວັດແທກຫຼັກໄມ້ໃນນ້ຳຕື້ນ ຂ້າງເຮືອຫາງຍາວຢູ່ແມ່ນ້ຳຂອງ.',
  'Look for the structure': 'ຊອກຫາໂຄງສ້າງ',
  'Factors, areas, journeys, fair shares and clever counting, on the railway, in the rice fields and at the market.':
    'ອຸປະຄູນ, ເນື້ອທີ່, ການເດີນທາງ, ການແບ່ງໃຫ້ຍຸຕິທຳ ແລະ ການນັບຢ່າງສະຫຼາດ ຢູ່ທາງລົດໄຟ, ທົ່ງນາ ແລະ ຕະຫຼາດ.',
  'The four friends look out over rice fields and limestone hills near Vang Vieng and sketch in a notebook.':
    'ໝູ່ທັງສີ່ຄົນເບິ່ງທົ່ງນາ ແລະ ພູຫີນປູນໃກ້ວັງວຽງ ແລ້ວແຕ້ມໃສ່ປຶ້ມຂຽນ.',
  'Take the next step': 'ກ້າວຕໍ່ໄປ',
  'Primary school in Laos ends at Grade 5, so these pages are for the first year of lower secondary, M1, or for keen Grade 5 pupils: ratios, circles, percentages, cones, arrangements and teamwork problems.':
    'ໂຮງຮຽນປະຖົມຂອງລາວຈົບທີ່ ປ.5 ສະນັ້ນ ໜ້າເຫຼົ່ານີ້ແມ່ນສຳລັບ ມ.1 ຫຼື ນັກຮຽນ ປ.5 ທີ່ຢາກທ້າທາຍຕົນເອງ: ອັດຕາສ່ວນ, ວົງມົນ, ສ່ວນຮ້ອຍ, ຮູບຈວຍ, ການຈັດລຽງ ແລະ ໂຈດການເຮັດວຽກຮ່ວມກັນ.',
  'From the top of Mount Phousi in Luang Prabang the four friends look down on the bend where the Nam Khan meets the Mekong.':
    'ຈາກຈອມພູສີໃນຫຼວງພະບາງ, ໝູ່ທັງສີ່ຄົນເບິ່ງລົງໄປບ່ອນທີ່ນ້ຳຄານໄຫຼລົງແມ່ນ້ຳຂອງ.',
  // topic page
  "That page isn't ready yet": 'ໜ້ານີ້ຍັງບໍ່ທັນພ້ອມ',
  'Back to all grades': 'ກັບໄປທຸກຊັ້ນຮຽນ',
  "Let's Explore": 'ມາສຳຫຼວດນຳກັນ',
  'On this page': 'ຢູ່ໜ້ານີ້',
  'Example': 'ຕົວຢ່າງ',
  'Key ideas': 'ໃຈຄວາມສຳຄັນ',
  'Remember': 'ຈື່ໄວ້',
  'Practise': 'ຝຶກຫັດ',
  'Next step ▶': 'ຂັ້ນຕໍ່ໄປ ▶',
  'Show all': 'ສະແດງທັງໝົດ',
  'Step {0} of {1}': 'ຂັ້ນທີ {0} ໃນ {1}',
  'All done ✓': 'ແລ້ວໝົດ ✓',
  'Notes for parents & teachers': 'ໝາຍເຫດສຳລັບພໍ່ແມ່ ແລະ ຄູ',
  'Back to all topics': 'ກັບໄປທຸກບົດ',
  '{0} of {1} questions solved': 'ແກ້ໄດ້ແລ້ວ {0} ໃນ {1} ຂໍ້',
  '{0} on your own': 'ເຮັດເອງ {0} ຂໍ້',
  '{0} with help': 'ມີການຊ່ວຍ {0} ຂໍ້',
  '{0} solution opened': 'ເປີດເບິ່ງວິທີແກ້ {0} ຂໍ້',
  '{0} solutions opened': 'ເປີດເບິ່ງວິທີແກ້ {0} ຂໍ້',
  '{0} left': 'ຍັງເຫຼືອ {0} ຂໍ້',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'ແກ້ໂຈດໃຫ້ໄດ້ ເພື່ອເກັບດາວ. ຂໍ້ທີ່ເຮັດເອງຖືກແຕ່ເທື່ອທຳອິດໄດ້ຄະແນນຫຼາຍສຸດ; ເປີດເບິ່ງວິທີແກ້ບໍ່ໄດ້ດາວ. ★★★ = 90% ຂຶ້ນໄປ.',
  'Start again': 'ເລີ່ມໃໝ່',
  'Clear your answers for this topic?': 'ລຶບຄຳຕອບຂອງເຈົ້າໃນບົດນີ້ບໍ?',
  // progress page
  'My Stars · Lao Maths Thinkers': 'ດາວຂອງຂ້ອຍ · Lao Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'ເຈົ້າເກັບໄດ້ {0} ດາວແລ້ວ. ສູ້ຕໍ່ໄປ!',
  'You have collected {0} stars so far. Keep going!': 'ເຈົ້າເກັບໄດ້ {0} ດາວແລ້ວ. ສູ້ຕໍ່ໄປ!',
  "This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.":
    'ນີ້ແມ່ນຜົນການຮຽນທີ່ເກັບໄວ້ໃນເຄື່ອງນີ້. ຖ້າເດັກຫຼາຍຄົນໃຊ້ເຄື່ອງດຽວກັນ ຜົນການຮຽນຈະປົນກັນ ສະນັ້ນ ກະລຸນາຢ່າໃຊ້ດາວຕັດສິນວ່າເດັກຄົນໜຶ່ງເຮັດໄດ້ຫຍັງ.',
  'Solved': 'ແກ້ໄດ້ແລ້ວ',
  'Stars': 'ດາວ',
  'Clear all my progress': 'ລຶບຜົນການຮຽນທັງໝົດ',
  'Clear ALL progress on this device?': 'ລຶບຜົນການຮຽນ ທັງໝົດ ໃນເຄື່ອງນີ້ບໍ?',
  'For Parents & Teachers · Lao Maths Thinkers': 'ສຳລັບພໍ່ແມ່ ແລະ ຄູ · Lao Maths Thinkers',
  // engine.js: questions
  'Warm-up': 'ເລີ່ມຕົ້ນ',
  'Practice': 'ຝຶກຫັດ',
  'Challenge': 'ທ້າທາຍ',
  'Question {0}': 'ຂໍ້ທີ {0}',
  'Question {0}, choices': 'ຂໍ້ທີ {0}, ຕົວເລືອກ',
  'answer': 'ຄຳຕອບ',
  'answer {0} of {1}': 'ຄຳຕອບທີ {0} ໃນ {1}',
  'whole number': 'ຈຳນວນຖ້ວນ',
  'numerator': 'ພູດ',
  'denominator': 'ພາກ',
  'in {0}': 'ເປັນ {0}',
  '<b>Choose all</b> that are correct.': '<b>ເລືອກທຸກຂໍ້</b>ທີ່ຖືກ.',
  'is less than': 'ນ້ອຍກວ່າ',
  'is equal to': 'ເທົ່າກັບ',
  'is greater than': 'ໃຫຍ່ກວ່າ',
  'Write your working or proof here': 'ຂຽນວິທີຄິດ ຫຼື ເຫດຜົນຂອງເຈົ້າໃສ່ນີ້',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.': 'ຂຽນເຫດຜົນຂອງເຈົ້າໃສ່ນີ້ກ່ອນ. ແລ້ວເປີດຄຳຕອບຕົວຢ່າງ ແລະ ໝາຍຂໍ້ທີ່ເຈົ້າຂຽນເຖິງແລ້ວ.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'ຖ້າມີຫຼາຍຄຳຕອບ ໃຫ້ພິມທັງໝົດ ເຊັ່ນ <code>3 ແລະ -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'ພິມເປັນຄູ່ ເຊັ່ນ <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).': 'ພິມອະສົມຜົນ ເຊັ່ນ <code>m &lt; 2</code> ຫຼື <code>-1 &lt;= x &lt; 3</code> (ໃຊ້ &lt;= ແທນ ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'ພິມສຳນວນ ເຊັ່ນ <code>3x - 4</code> ຫຼື <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'ເປີດຄຳຕອບຕົວຢ່າງ',
  'Check my answer': 'ກວດຄຳຕອບ',
  'Show me how': 'ສະແດງວິທີເຮັດ',
  '↻ Try it again': '↻ ລອງໃໝ່',
  'Finish first!': 'ເຮັດໃຫ້ແລ້ວກ່ອນ!',
  'Pick an answer, then press <b>Check</b>.': 'ເລືອກຄຳຕອບ ແລ້ວກົດ <b>ກວດ</b>.',
  'Fill in every answer first.': 'ຕື່ມຄຳຕອບໃຫ້ຄົບກ່ອນ.',
  'Nearly there!': 'ໃກ້ຖືກແລ້ວ!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'ເລກສ່ວນຂອງເຈົ້າມີຄ່າຖືກແລ້ວ ແຕ່ຍັງບໍ່ທັນ<b>ຄັດຈ້ອນ</b>. ໃຫ້ຫານພູດ ແລະ ພາກໃຫ້ອຸປະຄູນຮ່ວມ ແລ້ວກວດໃໝ່.',
  '<b>Hint:</b> {0}': '<b>ຄຳແນະນຳ:</b> {0}',
  'Read the question again carefully.': 'ອ່ານຄຳຖາມຄືນໃໝ່ໃຫ້ລະອຽດ.',
  'Model answer': 'ຄຳຕອບຕົວຢ່າງ',
  '<b>Check your own answer:</b>': '<b>ກວດຄຳຕອບດ້ວຍຕົນເອງ:</b>',
  'Hide solution': 'ເຊື່ອງວິທີແກ້',
  'Show solution': 'ເບິ່ງວິທີແກ້',
  "Let's look at it together": 'ມາເບິ່ງນຳກັນ',
  "Here's how to do it": 'ເຮັດແບບນີ້',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'ອ່ານແຕ່ລະຂັ້ນ ແລ້ວກົດ <b>ລອງໃໝ່</b> ເພື່ອເຮັດອີກເທື່ອ.',
  'Worked solution': 'ວິທີແກ້',
  'Self-check': 'ກວດດ້ວຍຕົນເອງ',
  'Not tried': 'ຍັງບໍ່ໄດ້ເຮັດ',
  '✓ Self-checked': '✓ ກວດເອງແລ້ວ',
  '✓ First try!': '✓ ຖືກເທື່ອທຳອິດ!',
  '✓ Solved with help': '✓ ແກ້ໄດ້ ໂດຍມີການຊ່ວຍ',
  'Solution opened': 'ເປີດເບິ່ງວິທີແກ້ແລ້ວ',
  'Not solved yet': 'ຍັງແກ້ບໍ່ທັນໄດ້',
  'Check what you typed': 'ກວດສິ່ງທີ່ເຈົ້າພິມ',
  'That is the same answer as before': 'ຄຳຕອບນີ້ຄືກັບເທື່ອກ່ອນ',
  'It has not used up your second try. What would you like to do?': 'ຍັງບໍ່ນັບເປັນການລອງເທື່ອທີສອງ. ເຈົ້າຢາກເຮັດແນວໃດ?',
  'Try a different answer': 'ລອງຄຳຕອບອື່ນ',
  'See the working': 'ເບິ່ງວິທີແກ້',
  'Have another go': 'ລອງອີກເທື່ອ',
  // units.js: the name of a unit in a message
  'thousand kip': 'ພັນກີບ', kip: 'ກີບ', litres: 'ລິດ', mL: 'ml', '°C': '°C', degrees: 'ອົງສາ', seconds: 'ວິນາທີ', minutes: 'ນາທີ', hours: 'ຊົ່ວໂມງ',
  days: 'ມື້', weeks: 'ອາທິດ', months: 'ເດືອນ', years: 'ປີ',
  // marking.js: what is wrong with an answer
  'Answer {0}': 'ຄຳຕອບທີ {0}',
  '{box} is not right yet.': '{box} ຍັງບໍ່ທັນຖືກ.',
  '{box} is right.': '{box} ຖືກແລ້ວ.',
  '{typed} does not have the right value.': '{typed} ມີຄ່າບໍ່ຖືກ.',
  '{box}: {typed} does not have the right value.': '{box}: {typed} ມີຄ່າບໍ່ຖືກ.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': '{box} ມີຄ່າຖືກແລ້ວ ແຕ່ຍັງບໍ່ທັນ<b>ຄັດຈ້ອນ</b>.',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'ເລກສ່ວນຂອງເຈົ້າເທົ່າກັບຄຳຕອບ ແຕ່ໂຈດໃຫ້ຂຽນໃນຮູບແບບອື່ນ. ອ່ານຄຳຖາມຄືນໃໝ່.',
  '{box} is equal to the answer, but the question asks for another form.': '{box} ເທົ່າກັບຄຳຕອບ ແຕ່ໂຈດໃຫ້ຂຽນໃນຮູບແບບອື່ນ.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'ສຳນວນຂອງເຈົ້າເທົ່າກັບຄຳຕອບ ແຕ່ຍັງມີວົງເລັບ. ໃຫ້ກະຈາຍ ແລະ ເຮັດໃຫ້ງ່າຍ.',
  '{box} is equal to the answer, but it still has brackets.': '{box} ເທົ່າກັບຄຳຕອບ ແຕ່ຍັງມີວົງເລັບ.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'ກວດ<b>ຫົວໜ່ວຍ</b>. ຄຳຕອບນີ້ເປັນ <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'ກວດ<b>ຫົວໜ່ວຍ</b>ຂອງ{box}. ຄຳຕອບນັ້ນເປັນ <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'ກວດ<b>ຫົວໜ່ວຍ</b>. ຄຳຕອບນີ້ບໍ່ໃຊ້ຫົວໜ່ວຍທີ່ເຈົ້າພິມ.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'ກວດ<b>ຫົວໜ່ວຍ</b>ຂອງ{box}. ຄຳຕອບນັ້ນບໍ່ໃຊ້ຫົວໜ່ວຍທີ່ເຈົ້າພິມ.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'ພາກເປັນ <b>0</b> ບໍ່ໄດ້: ບໍ່ມີຫຍັງແບ່ງອອກເປັນ 0 ສ່ວນເທົ່າກັນໄດ້.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: ພາກເປັນ <b>0</b> ບໍ່ໄດ້ ເພາະບໍ່ມີຫຍັງແບ່ງອອກເປັນ 0 ສ່ວນເທົ່າກັນໄດ້.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'ຂ້ອຍອ່ານຄຳຕອບນັ້ນບໍ່ອອກ. ໃຫ້ພິມແຕ່ຈຳນວນ ເຊັ່ນ <b>12</b>, <b>0,5</b> ຫຼື <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'ຂ້ອຍອ່ານ{box}ບໍ່ອອກ. ໃຫ້ພິມແຕ່ຈຳນວນ ເຊັ່ນ <b>12</b>, <b>0,5</b> ຫຼື <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'ຂ້ອຍອ່ານຄຳຕອບນັ້ນບໍ່ອອກ. ເບິ່ງຕົວຢ່າງຢູ່ກ້ອງຫ້ອງຄຳຕອບ.',
  'I cannot read {box}. Look at the example under the boxes.': 'ຂ້ອຍອ່ານ{box}ບໍ່ອອກ. ເບິ່ງຕົວຢ່າງຢູ່ກ້ອງຫ້ອງຄຳຕອບ.',
  'Slide sideways to see the rest': 'ເລື່ອນໄປທາງຂ້າງ ເພື່ອເບິ່ງສ່ວນທີ່ເຫຼືອ',
  'How to type numbers': 'ວິທີພິມຈຳນວນ',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'ພິມຈຳນວນຖ້ວນດ້ວຍຕົວເລກເທົ່ານັ້ນ. ບໍ່ຕ້ອງພິມເຄື່ອງໝາຍ (,), (.) ຫຼື ຍະຫວ່າງ ທີ່ເຈົ້າເຫັນຢູ່ໃນຈຳນວນໃຫຍ່.',
  'Accepted': 'ພິມແບບນີ້ໄດ້',
  'Not accepted': 'ພິມແບບນີ້ບໍ່ໄດ້',
  'Whole number': 'ຈຳນວນຖ້ວນ',
  'Decimal': 'ຈຳນວນທົດສະນິຍົມ',
  'Fraction': 'ເລກສ່ວນ',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'ຈຳນວນທົດສະນິຍົມໃຊ້ (.) ຫຼື (,) ກໍໄດ້: <b>0.5</b> ແລະ <b>0,5</b> ແມ່ນຈຳນວນດຽວກັນ.',
  'A fraction must be in its simplest form.': 'ເລກສ່ວນຕ້ອງຄັດຈ້ອນໃຫ້ຮຽບຮ້ອຍ.',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'ກວດວິທີທີ່ເຈົ້າພິມຈຳນວນ. ໃຫ້ພິມ <b>20000</b>, ບໍ່ແມ່ນ <b>20,000</b>, <b>20.000</b> ຫຼື <b>20 000</b>.',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'ກວດວິທີທີ່ເຈົ້າພິມ{box}. ໃຫ້ພິມ <b>20000</b>, ບໍ່ແມ່ນ <b>20,000</b>, <b>20.000</b> ຫຼື <b>20 000</b>.',
  // engine.js: thinking-skill labels
  'Spot the error': 'ຊອກບ່ອນຜິດ',
  'Explain your thinking': 'ອະທິບາຍວິທີຄິດ',
  'Compare methods': 'ປຽບທຽບວິທີ',
  'Read the data': 'ອ່ານຂໍ້ມູນ',
  'Work it out together': 'ຄິດນຳກັນ',
  'Around the world': 'ທົ່ວໂລກ',
  'Invent your own': 'ແຕ່ງໂຈດເອງ',
  'Does it make sense?': 'ສົມເຫດສົມຜົນບໍ?',
  // explorer.js
  'Explore': 'ສຳຫຼວດ',
  'Play with it': 'ລອງຫຼິ້ນເບິ່ງ',
  'Both {0}': 'ທັງສອງ {0}',
  'School': 'ໂຮງຮຽນ',
  'Graph': 'ກຣາບ',
  'Track': 'ທາງແລ່ນ',
  'Progress bar': 'ແຖບຄວາມຄືບໜ້າ',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isLo
  ? ['ເກັ່ງຫຼາຍ!', 'ຖືກຕ້ອງ!', 'ຄິດໄດ້ດີຫຼາຍ!', 'ແມ່ນແລ້ວ!', 'ດີເລີດ!', 'ຖືກແລ້ວ ເຮັດໄດ້ດີ!', 'ສຸດຍອດ!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Great, you got it!', 'Brilliant!', 'Correct, great work!', 'Super! Correct!'];
export const TRY = isLo
  ? ['ຍັງບໍ່ທັນຖືກ…', 'ໃກ້ຖືກແລ້ວ! ລອງໃໝ່ອີກ.', 'ອືມ… ກວດຄືນອີກເທື່ອ.', 'ພະຍາຍາມດີແລ້ວ! ເບິ່ງຄຳແນະນຳ.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
