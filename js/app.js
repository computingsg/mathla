import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it everywhere (grep for it) whenever one of these files changes.
import { renderQuestion } from './engine.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import { t as tr, isLo, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import * as A from './art.js';
import { laoDigitsOn, setLaoDigits } from './digits.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
const SITE = 'Lao Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Primary school in Laos has five years, so the sixth level is labelled as the first year of lower secondary, M1.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), no: 1, home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), no: 2, home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), no: 3, home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), no: 4, home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), no: 5, home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6 (M1)'), no: 6, home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Lao titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('Lao Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isLo ? 'ພາສາ / Language' : 'Language / ພາສາ');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['lo', 'ລາວ', 'ພາສາລາວ', 'lo']].map(([code, short, name, lang]) => {
    const on = (code === 'lo') === isLo;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  // Digit switch: the button shows the digits it changes to.
  const dig = document.createElement('button');
  dig.type = 'button';
  dig.className = 'digit-toggle';
  dig.dataset.keepDigits = '';
  const label = () => {
    dig.textContent = laoDigitsOn() ? '123' : '໑໒໓';
    dig.title = laoDigitsOn() ? tr('Show digits as 1, 2, 3') : tr('Show Lao digits');
    dig.setAttribute('aria-label', dig.title);
  };
  label();
  dig.addEventListener('click', () => { setLaoDigits(!laoDigitsOn()); label(); });
  nav.append(dig);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for children in Laos, from Grade 1 to the first year of lower secondary. The scenes were painted with AI; Khaen the saola calf and every maths diagram are drawn by hand in code.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  main.removeAttribute('data-keep-digits');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}1f;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Lao).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|ນິທານຄະນິດສາດ|ຄະນິດສາດໃນຊີວິດ|ວິທີຄິດ|ສຳຫຼວດ): /i, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// ---------- home: the river picture, six woven cloths (one a grade), and pages from Lao life ----------
const HOME_PIC = { src: 'img/home.webp', alt: 'Morning on the Mekong: Dao, Anou, Seng and Mai sit on the river bank with a basket of sticky rice, long-tail boats on the water and misty hills behind.' };
const LIFE = ['L3', 'p3L6', 'p2L6', 'p5L4', 'L4', 'p5S5'];
const levelTopics = L => allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
function renderIndex() {
  document.title = tr('Lao Maths Thinkers · Grade 1 to Grade 6');
  const opts = L => levelTopics(L).map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="river">
    <img class="river-pic" src="${HOME_PIC.src}" width="1200" height="675" alt="${tr(HOME_PIC.alt)}">
    <div class="river-cloth">
      <h1>${tr('Think it through, one thread at a time.')}</h1>
      <p>${tr('Maths puzzles and stories from Lao life, for Grade 1 up to the first year of lower secondary. Start on any page you like.')}</p>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn coral" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <section class="loom" aria-label="${tr('Choose a grade')}">
    ${Object.values(LEVELS).map(L => {
    const ts = levelTopics(L), stars = ts.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<a class="cloth" data-level="${L.key}" href="${L.home}" aria-label="${L.label}"><span class="cloth-no">${L.no}</span><span class="cloth-name">${L.label}</span>
      <span class="cloth-meta">${tr('{0} pages', ts.length)}<br>★ ${stars}/${ts.length * 3}</span></a>`;
  }).join('')}
  </section>
  <section class="life">
    <div class="life-head"><h2>${tr('Maths that lives in Laos')}</h2><p>${tr('Music, weaving, boat racing, the river and the railway: each of these pages starts from something real.')}</p></div>
    <div class="life-row">${LIFE.map(id => allTopics.find(t => t.id === id)).filter(t => t && TOPICS[t.id]).map(t => {
    const T = TOPICS[t.id];
    return `<a class="life-card" data-level="${t.level}" href="#/t/${t.id}"><span class="life-pic">${T.img ? pic(T.img) : T.art ? T.art() : artLabel(A.castScene())}</span><b>${bareTitle(t.title)}</b><small>${LEVELS[t.level].label}</small></a>`;
  }).join('')}</div>
  </section>
  <section class="meet">
    <div class="meet-leo">${A.svg('-80 -80 160 200', A.leo({ pose: 'wave' }), tr('Khaen the saola calf'))}</div>
    <div><h2>${tr('Meet Khaen')}</h2><p>${tr('Khaen is a saola, one of the rarest animals on Earth, from the forests of the Annamite mountains. The name comes from the khaen, the Lao bamboo mouth organ. Khaen thinks aloud with four friends: Anou from Vientiane, Dao from Pakse, Seng from Luang Namtha and Mai from Phonsavan.')}</p>${btnAdults()}</div>
  </section>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// ---------- level homes ----------
const HEROES = {
  p1: { h: 'Count, sort and share', p: 'Tens and ones, balances, shapes and first number puzzles, with sticky-rice baskets, ducks and mangoes to count.', alt: 'In the yard of a wooden stilt house, Mai and Anou count mangoes into woven baskets while ducks walk past.' },
  p2: { h: 'Spot the pattern', p: 'Odd and even, magic squares, cube puzzles and bar models, from the boat race to the vegetable garden.', alt: 'Dao and Seng look at the repeating pattern on a cloth that a weaver is making on a wooden loom under her house.' },
  p3: { h: 'Find a clever way', p: 'Quick adding and multiplying, catching up, counting without missing any, and planning a route.', alt: 'Seng and Mai compare fruit at a village morning market, with hills in the mist behind the stalls.' },
  p4: { h: 'Think like a detective', p: 'Decimals that never stop, angles, boats on the current, logic puzzles and the pigeonhole principle.', alt: 'Anou and Dao measure a pole in the shallow water beside a long-tail boat on the Mekong.' },
  p5: { h: 'Look for the structure', p: 'Factors, areas, journeys, fair shares and clever counting, on the railway, in the rice fields and at the market.', alt: 'The four friends look out over rice fields and limestone hills near Vang Vieng and sketch in a notebook.' },
  p6: { h: 'Take the next step', p: 'Primary school in Laos ends at Grade 5, so these pages are for the first year of lower secondary, M1, or for keen Grade 5 pupils: ratios, circles, percentages, cones, arrangements and teamwork problems.', alt: 'From the top of Mount Phousi in Luang Prabang the four friends look down on the bend where the Nam Khan meets the Mekong.' },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = levelTopics(L)[0];
  main.innerHTML = `${levelSwitch()}
  <section class="lv-hero">
    <img src="img/${L.key}/hero.webp" width="1200" height="675" alt="${tr(H.alt)}">
    <div class="lv-text"><span class="lv-name">${L.label}</span><h1>${tr(H.h)}</h1><p>${tr(H.p)}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', 1)}</a>` : ''}</div>
  </section>
  ${L.parts.map(p => `
    <div class="part-head"><h2>${p.title}</h2><p>${p.blurb}</p></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit" style="--u:${u.color}">
        <div class="unit-top">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}
  <p class="lv-end">${btnAdults()}</p>`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.toggleAttribute('data-keep-digits', !!t.keepDigits); // the Lao-digit page explains both kinds of digit
  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="--u:${u.color}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : artLabel(A.castScene((t.explore?.steps || []).map(x => x.who)))}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico">🔍</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : t.img && t.art ? t.art() : artLabel(A.castScene(t.explore.steps.map(x => x.who).reverse()))}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico">💡</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#24707a', '#a83a33', '#743d6d', '#8a5a10'][j % 4]; return `<div class="key" style="border-color:${c};background:${c}0d"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico">✏️</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key ideas'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 675}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · Lao Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--sun);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--indigo)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -80 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Khaen the saola calf'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr("This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.")}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Lao versions) ----------
const MAP_DOC = 'https://github.com/computingsg/mathla/blob/main/docs/LAO-ALIGNMENT.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathla/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>Lao Maths Thinkers</b> is free, interactive maths-thinking practice for children in Laos, from <b>Grade 1</b> to the first year of lower secondary. It opens in English and every page has a <b>Lao</b> version: press <b lang="lo">ລາວ</b> at the top. The questions grow out of Lao life: sticky rice and khao tom, weaving, the khaen, boat racing, the Mekong, coffee from Paksong and the Lao–China Railway.</p>
  <h3>What it is for</h3>
  <p>These are problems to think about, not drill. Children draw a picture or a bar model, try a number and test it, work backwards, look for a pattern and explain why. The pages go alongside the school textbook; they do not replace it.</p>
  <h3>How a page works</h3>
  <ul>
    <li><b>Let's Explore</b>: a worked example that opens one step at a time, so a child can think before looking.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>. After a second, different wrong try the <i>worked solution</i> appears, and the child can try again.</li>
    <li><b>Stars</b>: ★★★ means 90% or more, and first tries count most. Opening a solution earns no star, and a question solved after a hint or a solution is counted as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer. Progress stays in this browser and nothing is sent anywhere, so children who share a device share one record.</li>
  </ul>
  <h3>Fit with the Lao curriculum</h3>
  <p>Grades 1 to 5 are matched to the units of the Ministry of Education and Sports mathematics textbooks. Primary school in Laos has five years, so our sixth level is for <b>the first year of lower secondary (M1)</b>, or for keen Grade 5 pupils. The government has announced a move to six years of primary from 2028–2029.</p>
  <p>Many pages are <b>enrichment</b>: heads-and-legs puzzles, magic squares, the pigeonhole principle and route counting are not in the primary books. Each page ends with notes that say where it fits, what children often get wrong and one tip. The full list is in <a href="${MAP_DOC}" rel="noopener">docs/LAO-ALIGNMENT.md</a>. We matched units from the books' contents pages, so a teacher may know a better place for some of them.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals with a comma or a point (<code>0,5</code> or <code>0.5</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>), in ordinary digits or Lao digits (<code data-keep-digits>໓໕</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. Press <b data-keep-digits>໑໒໓</b> at the top to see every number on the site in Lao digits. A fraction must be in its <b>simplest form</b>: <code>10/24</code> gets a gentle reminder. You can leave the unit out. If your child types one, in English or Lao, it must be the unit the question asks for: <code>80 kg</code> is not accepted for a length in centimetres.</p>
  <h3>Please check the Lao</h3>
  <p>The Lao text was translated by AI, using the words of the Ministry's textbooks where we could find them. <b>A Lao teacher has not checked it yet.</b> If a word or a question sounds wrong, please <a href="${ISSUES}" rel="noopener">tell us on GitHub</a>.</p>
  <h3>Credits and licence</h3>
  <p>Adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG. The topic order follows the contents list of a maths-thinking workbook; no text or pictures from it are used. The painted scenes were made with AI. Khaen the saola calf and every maths diagram are drawn in code to match the numbers in the question. The woven borders are our own patterns, inspired by the hem of the sinh. Content and pictures: <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>. Code: MIT.</p>`;
const ABOUT_LO = `
  <h1>ສຳລັບພໍ່ແມ່ ແລະ ຄູ</h1>
  <p><b>Lao Maths Thinkers</b> ແມ່ນເວັບໄຊຝຶກຄິດແບບຄະນິດສາດ ໃຊ້ໄດ້ໂດຍບໍ່ເສຍເງິນ ສຳລັບເດັກໃນປະເທດລາວ ຕັ້ງແຕ່ <b>ປ.1</b> ຫາ ມ.1. ເວັບໄຊເປີດເປັນພາສາອັງກິດກ່ອນ ແລະ ທຸກໜ້າມີ<b>ພາສາລາວ</b>: ກົດ <b>ລາວ</b> ຫຼື <b>EN</b> ຢູ່ດ້ານເທິງ. ຄຳຖາມມາຈາກຊີວິດປະຈຳວັນຂອງຄົນລາວ: ເຂົ້າໜຽວ, ເຂົ້າຕົ້ມ, ການຕ່ຳຫູກ, ແຄນ, ການຊ່ວງເຮືອ, ແມ່ນ້ຳຂອງ, ກາເຟປາກຊ່ອງ ແລະ ລົດໄຟລາວ-ຈີນ.</p>
  <h3>ເວັບໄຊນີ້ມີໄວ້ເພື່ອຫຍັງ</h3>
  <p>ນີ້ແມ່ນໂຈດທີ່ໃຫ້ເດັກໄດ້ຄິດ ບໍ່ແມ່ນການທ່ອງຈຳ. ເດັກຈະໄດ້ແຕ້ມຮູບ ຫຼື ແຜນວາດແທ່ງ, ລອງຈຳນວນແລ້ວກວດຄືນ, ຄິດຍ້ອນກັບ, ຊອກຫາແບບແຜນ ແລະ ອະທິບາຍເຫດຜົນ. ໃຫ້ໃຊ້ຄຽງຄູ່ກັບປຶ້ມແບບຮຽນ ບໍ່ແມ່ນໃຊ້ແທນ.</p>
  <h3>ວິທີໃຊ້ແຕ່ລະໜ້າ</h3>
  <ul>
    <li><b>ມາສຳຫຼວດນຳກັນ</b>: ຕົວຢ່າງທີ່ເປີດອອກເທື່ອລະຂັ້ນ ເພື່ອໃຫ້ເດັກຄິດກ່ອນເບິ່ງ.</li>
    <li><b>ຈື່ໄວ້</b>: ໃຈຄວາມສຳຄັນ ໃນບໍ່ເທົ່າໃດປະໂຫຍກ.</li>
    <li><b>ຝຶກຫັດ</b>: ຄຳຖາມມີສາມລະດັບ: ເລີ່ມຕົ້ນ, ຝຶກຫັດ ແລະ ທ້າທາຍ. ຖ້າຕອບຜິດເທື່ອທຳອິດ ຈະມີ<i>ຄຳແນະນຳ</i>. ຖ້າຜິດເທື່ອທີສອງດ້ວຍຄຳຕອບອື່ນ ຈະມີ<i>ວິທີແກ້</i>ສະແດງອອກມາ ແລະ ເດັກສາມາດລອງໃໝ່ໄດ້.</li>
    <li><b>ດາວ</b>: ★★★ ໝາຍຄວາມວ່າຖືກ 90% ຂຶ້ນໄປ; ຂໍ້ທີ່ຖືກຕັ້ງແຕ່ເທື່ອທຳອິດໄດ້ຄະແນນຫຼາຍສຸດ. ການເປີດເບິ່ງວິທີແກ້ບໍ່ໄດ້ດາວ ແລະ ຂໍ້ທີ່ແກ້ໄດ້ຫຼັງຈາກເບິ່ງຄຳແນະນຳ ຫຼື ວິທີແກ້ ຈະນັບເປັນ "ມີການຊ່ວຍ". ດາວມີໄວ້ໃຫ້ກຳລັງໃຈ ບໍ່ແມ່ນການສອບເສັງ: ຖ້າຢາກຮູ້ວ່າເດັກເຂົ້າໃຈບໍ ໃຫ້ເດັກອະທິບາຍຄຳຕອບ. ຜົນການຮຽນເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ ບໍ່ໄດ້ສົ່ງໄປໃສ ສະນັ້ນ ເດັກທີ່ໃຊ້ເຄື່ອງດຽວກັນຈະມີຜົນການຮຽນລວມກັນ.</li>
  </ul>
  <h3>ຄວາມສອດຄ່ອງກັບຫຼັກສູດລາວ</h3>
  <p>ປ.1 ຫາ ປ.5 ໄດ້ທຽບກັບບົດຕ່າງໆ ໃນປຶ້ມແບບຮຽນຄະນິດສາດ ຂອງກະຊວງສຶກສາທິການ ແລະ ກິລາ. ໂຮງຮຽນປະຖົມຂອງລາວມີ 5 ປີ ສະນັ້ນ ລະດັບທີຫົກຂອງພວກເຮົາແມ່ນສຳລັບ <b>ມ.1</b> ຫຼື ນັກຮຽນ ປ.5 ທີ່ຢາກທ້າທາຍຕົນເອງ. ລັດຖະບານໄດ້ປະກາດວ່າຈະປ່ຽນເປັນປະຖົມ 6 ປີ ຕັ້ງແຕ່ສົກຮຽນ 2028–2029.</p>
  <p>ຫຼາຍໜ້າແມ່ນ<b>ບົດເສີມ</b>: ໂຈດຫົວກັບຂາ, ຮູບຈະຕຸລັດມະຫັດສະຈັນ, ຫຼັກການຮັງນົກກາງແກ ແລະ ການນັບເສັ້ນທາງ ບໍ່ມີໃນປຶ້ມປະຖົມ. ທ້າຍແຕ່ລະໜ້າມີໝາຍເຫດບອກວ່າໜ້ານັ້ນກົງກັບບົດໃດ, ເດັກມັກຜິດບ່ອນໃດ ແລະ ຄຳແນະນຳໜຶ່ງຂໍ້. ລາຍການທັງໝົດຢູ່ໃນ <a href="${MAP_DOC}" rel="noopener">docs/LAO-ALIGNMENT.md</a>. ພວກເຮົາທຽບຈາກໜ້າສາລະບານຂອງປຶ້ມ ສະນັ້ນ ຄູອາດຮູ້ຈັກບ່ອນທີ່ເໝາະສົມກວ່າ.</p>
  <h3>ການພິມຄຳຕອບ</h3>
  <p>ຫ້ອງຄຳຕອບຮັບຈຳນວນຖ້ວນ, ຈຳນວນທົດສະນິຍົມທີ່ໃຊ້ (,) ຫຼື (.) (<code>0,5</code> ຫຼື <code>0.5</code>), ເລກສ່ວນ (<code>7/4</code>), ເລກສ່ວນປະສົມ (<code>1 3/4</code>) ແລະ ຈຳນວນລົບ (<code>-5</code>) ຈະພິມດ້ວຍເລກທຳມະດາ ຫຼື ເລກລາວ (<code data-keep-digits>໓໕</code>) ກໍໄດ້. ຈຳນວນຖ້ວນໃຫ້ພິມດ້ວຍຕົວເລກເທົ່ານັ້ນ: <code>20000</code>, ບໍ່ແມ່ນ <code>20,000</code>, <code>20.000</code> ຫຼື <code>20 000</code>. ກົດ <b data-keep-digits>໑໒໓</b> ຢູ່ດ້ານເທິງ ເພື່ອເບິ່ງທຸກຈຳນວນເປັນເລກລາວ. ເລກສ່ວນຕ້ອງ<b>ຄັດຈ້ອນ</b>ໃຫ້ຮຽບຮ້ອຍ: ຖ້າພິມ <code>10/24</code> ຈະມີຄຳເຕືອນ. ບໍ່ພິມຫົວໜ່ວຍກໍໄດ້. ຖ້າພິມ (ພາສາລາວ ຫຼື ອັງກິດ) ຕ້ອງເປັນຫົວໜ່ວຍທີ່ໂຈດຖາມ: ຖ້າໂຈດຖາມຄວາມຍາວເປັນຊັງຕີແມັດ <code>80 kg</code> ຈະບໍ່ຖືກ.</p>
  <h3>ຊ່ວຍກວດພາສາລາວໃຫ້ແດ່</h3>
  <p>ຂໍ້ຄວາມພາສາລາວແປດ້ວຍ AI ໂດຍໃຊ້ຄຳສັບຈາກປຶ້ມແບບຮຽນຂອງກະຊວງເທົ່າທີ່ຊອກໄດ້. <b>ຍັງບໍ່ທັນມີຄູຄົນລາວກວດເທື່ອ.</b> ຖ້າຄຳໃດ ຫຼື ໂຈດໃດຟັງແລ້ວບໍ່ຖືກ ກະລຸນາ<a href="${ISSUES}" rel="noopener">ບອກພວກເຮົາຢູ່ GitHub</a>.</p>
  <h3>ທີ່ມາ ແລະ ລິຂະສິດ</h3>
  <p>ດັດແປງຈາກ <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> ຂອງ ComputingSG. ລຳດັບບົດອີງໃສ່ສາລະບານຂອງປຶ້ມຝຶກຄິດຄະນິດສາດຫົວໜຶ່ງ ໂດຍບໍ່ໄດ້ໃຊ້ຂໍ້ຄວາມ ຫຼື ຮູບຈາກປຶ້ມນັ້ນ. ຮູບແຕ້ມທິວທັດສ້າງດ້ວຍ AI. ແຄນ ລູກເສົາຫຼາ ແລະ ຮູບຄະນິດສາດທຸກຮູບແຕ້ມດ້ວຍລະຫັດ ໃຫ້ກົງກັບຕົວເລກໃນໂຈດ. ລາຍຕ່ຳແມ່ນພວກເຮົາອອກແບບເອງ ໂດຍໄດ້ແຮງບັນດານໃຈຈາກຕີນສິ້ນ. ເນື້ອໃນ ແລະ ຮູບ: <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>. ລະຫັດ: MIT.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · Lao Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isLo ? 'lo' : 'en'}">${isLo ? ABOUT_LO : ABOUT_EN}</div>`;
}

route();
