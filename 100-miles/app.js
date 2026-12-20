// 100 Miles — страница игры (RU/EN). Карта реки сбоку = прогресс прокрутки: плот сам плывёт вниз,
// отметки — главы (клик прокручивает к главе), мили растут, небо страницы меняется по главам,
// в ночной главе из воды выглядывает Тёмный, в главе маяка лампу зажигают кликом — страница светлеет к рассвету.

const UI = {
  ru: {
    hook: 'Сто миль вниз по реке. Ночью спасает только огонь.',
    heroSub: 'Выживание на плоту с попутчиками: днём успей в лагерь до заката, ночью держись у костра, а на сотой миле зажги погасший маяк.',
    playDemo: 'Играть в демо', contact: 'Связаться', scrollCue: 'Листай вниз — плот поплывёт ↓',
    ofmiles: '/100 миль', toLh: 'миль до маяка', raftNav: 'Плот: тащи вдоль реки или жми ↑ ↓ — страница поплывёт следом', zoneGo: 'Зона', lhGo: 'Маяк · 100 миля', mapAria: 'Карта реки: плот плывёт вниз, пока листаешь', chapter: 'Глава',
    gpTag: 'Как играть', gpTitle: 'День на реке, ночь у костра',
    zonesTitle: '5 зон по 20 миль: лесной каньон, снежное ущелье, джунгли, каньон плотины, штормовой перевал',
    ctaTitle: 'Скоро', cooperate: 'По вопросам сотрудничества', foot: '© CrazyBlox Games',
    phases: { day: 'День', dusk: 'Закат', night: 'Ночь', storm: 'Гроза', dawn: 'Рассвет' },
    biomes: ['Лес', 'Снег', 'Джунгли', 'Плотина', 'Маяк'],
    lampBtn: 'Зажги маяк', lampHint: 'Нажми на лампу', lampDone: 'Маяк горит!',
    hpLabel: 'Прочность', raftAria: 'Прочность плота', rafts: ['Плот', 'Парус', 'Навес', 'Бампер', 'Мотор', 'Обшивка'], hold: 'Держись!',
    noteFrom: 'Записка в лагере'
  },
  en: {
    hook: '100 miles downriver. At night, only fire keeps you alive.',
    heroSub: 'Raft survival with your crew: reach camp before sunset, stay by the fire at night, and relight the dead lighthouse at mile 100.',
    playDemo: 'Play the demo', contact: 'Contact us', scrollCue: 'Scroll down — the raft sets off ↓',
    ofmiles: '/100 mi', toLh: 'miles to the lighthouse', raftNav: 'Raft: drag it along the river or press ↑ ↓ — the page follows', zoneGo: 'Zone', lhGo: 'Lighthouse · mile 100', mapAria: 'River map: the raft drifts down as you scroll', chapter: 'Chapter',
    gpTag: 'Gameplay', gpTitle: 'Days on the river, nights by the fire',
    zonesTitle: '5 zones, 20 miles each: forest canyon, snow gorge, jungle, dam canyon, storm pass',
    ctaTitle: 'Coming soon', cooperate: 'Business inquiries', foot: '© CrazyBlox Games',
    phases: { day: 'Day', dusk: 'Sunset', night: 'Night', storm: 'Storm', dawn: 'Dawn' },
    biomes: ['Forest', 'Snow', 'Jungle', 'Dam', 'Lighthouse'],
    lampBtn: 'Light the lamp', lampHint: 'Tap the lamp', lampDone: 'The lamp is lit!',
    hpLabel: 'Durability', raftAria: 'Raft durability', rafts: ['Raft', 'Sail', 'Awning', 'Bumper', 'Motor', 'Hull'], hold: 'Hold on!',
    noteFrom: 'Note found in camp'
  }
};

const SOCIALS = [
  ['YouTube', 'https://youtube.com/@crazybloxgames'], ['TikTok', 'https://www.tiktok.com/@crazybloxgames'],
  ['Instagram', 'https://www.instagram.com/crazybloxgames'], ['Facebook', 'https://www.facebook.com/CrazyBloxGames'], ['crazybloxgames.github.io', 'https://crazybloxgames.github.io']
];

// Главы лора. Кадры — свежие из текущей сборки (tools/capture.mjs). Записки — дословно из story.json.
const CH = [
  { n: 1, sky: 'storm', title: { ru: 'Маяк погас', en: 'The light goes out' },
    panels: [
      { img: 'lore-1-beam', alt: { ru: 'Радужный маяк светит в ночи', en: 'The Rainbow Lighthouse shining at night' },
        cap: { ru: 'На сотой миле стоял Радужный маяк. Его свет сдерживал Тёмных.', en: 'At mile 100 stood the Rainbow Lighthouse. Its light held back the Dark Ones.' } },
      { img: 'lore-2-strike', alt: { ru: 'Молния бьёт в лампу маяка', en: 'Lightning strikes the lighthouse lamp' },
        cap: { ru: 'Но в бурю молния разбила лампу.', en: 'Then, in a storm, lightning shattered the lamp.' },
        bubbles: [{ t: { ru: 'БА-БАХ!', en: 'KRA-KOOM!' }, x: 14, y: 8, kind: 'sfx' }] },
      { img: 'lore-2b-dark', alt: { ru: 'Маяк погас: лампа тёмная, вокруг дождь', en: 'The lighthouse is dark: the lamp is out, rain all around' },
        cap: { ru: 'Свет погас.', en: 'The light went out.' } },
      { img: 'lore-3-wake', alt: { ru: 'Тёмный поднимается из реки у подножия маяка', en: 'A Dark One rises from the river at the foot of the lighthouse' },
        cap: { ru: 'В темноте из реки поднялись Тёмные.', en: 'In the dark, the Dark Ones rose from the river.' },
        bubbles: [{ t: '…', x: 50, y: 40, tail: 'b', kind: 'think' }] },
      { note: true, sign: { ru: 'Бран', en: 'Bran' },
        text: { ru: 'Я смотритель маяка. В грозу треснуло стекло, масло вытекло, фитиль сгорел. Иду вверх по реке за новыми частями. Ждите свет.',
                en: 'I keep the lighthouse. A storm cracked the glass, the oil ran out, the wick burned away. I\'m heading upriver for new parts. Watch for the light.' } }
    ] },

  { n: 2, sky: 'day', title: { ru: '100 миль вниз по реке', en: '100 miles downriver' },
    panels: [
      { video: 'river', wide: true, alt: { ru: 'Плот с тремя гребцами идёт по реке в каньоне', en: 'A raft with three rowers on a canyon river' },
        cap: { ru: 'Ты и двое попутчиков строите плот и плывёте к маяку. Сто миль, десять лагерей.', en: 'You and two companions build a raft and set off for the lighthouse. 100 miles, 10 camps.' },
        bubbles: [{ t: { ru: 'Гребём!', en: 'Row!' }, x: 58, y: 34, tail: 'l' }] },
      { img: 'lore-5-sunset', alt: { ru: 'Закат над рекой, впереди лагерь с пирсом', en: 'Sunset over the river, a camp with a pier ahead' },
        cap: { ru: 'Днём главное — успеть в лагерь до заката.', en: 'By day, the goal is to make camp before sunset.' },
        bubbles: [{ t: { ru: 'Солнце садится!', en: 'Sun\'s going down!' }, x: 6, y: 10, tail: 'r', kind: 'shout' }] },
      { note: true, sign: { ru: 'Поселенцы', en: 'Settlers' },
        text: { ru: 'Ночи всё длиннее. Каждый вечер мы смотрим вниз по реке и ждём свет маяка. Пока его нет — дров не жалеем.',
                en: 'The nights keep getting longer. Every evening we look downriver for the lighthouse. Until it shines, we don\'t spare the firewood.' } }
    ] },

  { n: 3, sky: 'night', peek: true, title: { ru: 'Ночь у костра', en: 'Night by the fire' },
    panels: [
      { img: 'lore-4-fire', alt: { ru: 'Путники у костра ночью', en: 'Travellers around a campfire at night' },
        cap: { ru: 'Ночью спасает только свет костра. Кто в круге света — того Тёмные не тронут.', en: 'At night, only firelight saves you. The Dark Ones never step into the circle.' },
        bubbles: [{ t: { ru: 'Подбрось дров!', en: 'More firewood!' }, x: 8, y: 8, tail: 'r' }] },
      { img: 'lore-6-pier', alt: { ru: 'Из-за фонаря на пирсе выглядывает Тёмный', en: 'A Dark One peeks out behind the lamp on the pier' },
        cap: { ru: 'Тёмные живут под водой и выходят ночью.', en: 'The Dark Ones live underwater and come out at night.' },
        bubbles: [{ t: { ru: 'Клюёт…', en: 'Got a bite…' }, x: 6, y: 64, tail: 'r' }] },
      { img: 'lore-7-grab', alt: { ru: 'Тёмный хватает рыбака на пирсе', en: 'A Dark One grabs the fisherman on the pier' },
        cap: { ru: 'Старый рыбак отошёл от света…', en: 'The old fisherman stepped out of the light…' },
        bubbles: [{ t: { ru: 'А-а-а!', en: 'Aaah!' }, x: 8, y: 52, tail: 'r', kind: 'shout' }] },
      { img: 'lore-8-carry', alt: { ru: 'Тёмный уносит рыбака с пирса', en: 'A Dark One carries the fisherman off the pier' },
        cap: { ru: '…и Тёмный утащил его под воду.', en: '…and the Dark One dragged him under.' } },
      { note: true, sign: { ru: 'Паренёк у костра', en: 'Kid by the fire' },
        text: { ru: 'Я считал: Тёмные ходят по берегу всю ночь, но в свет — ни шагу. Так что дрова не жалей.',
                en: 'I counted: the Dark Ones walk the shore all night, but never one step into the light. So don\'t spare the firewood.' } }
    ] },

  { n: 4, sky: 'night', lamp: true, title: { ru: 'Маяк', en: 'The Lighthouse' },
    panels: [
      { img: 'lore-9-giant', wide: true, alt: { ru: 'Гигантский Тёмный лезет по башне маяка', en: 'A giant Dark One climbs the lighthouse tower' },
        cap: { ru: 'Сотая миля. 99 ступеней вверх, а снизу по башне ползёт гигант.', en: 'Mile 100. 99 steps up, and a giant crawls up the tower behind you.' },
        bubbles: [{ t: { ru: 'Не стой!', en: 'Keep moving!' }, x: 62, y: 10, tail: 'l', kind: 'shout' }] },
      { note: true, sign: { ru: 'Бран', en: 'Bran' },
        text: { ru: 'Ключ от маяка у здешнего рыбака. Меня буря унесла на другой берег, к маяку мне не пройти. Зажги его вместо меня — я увижу свет.',
                en: 'The fisherman here has the lighthouse key. The storm swept me to the far shore and I can\'t reach the tower. Light it for me — I\'ll see the light.' } },
      { lampPanel: true, img: 'lore-10-lit', alt: { ru: 'Маяк с лампой', en: 'The lighthouse lamp' },
        cap: { ru: 'Луч проходит по кругу и прогоняет Тёмных.', en: 'The beam sweeps around and drives the Dark Ones away.' } },
      { img: 'lore-11-dawn', after: true, alt: { ru: 'Маяк светит на рассвете', en: 'The lighthouse shines at dawn' },
        cap: { ru: 'Гроза стихает. Наступает рассвет.', en: 'The storm dies down. Dawn breaks.' } },
      { img: 'lore-12-morning', after: true, alt: { ru: 'Утро у костра, команда в лагере', en: 'Morning by the campfire, the crew in camp' },
        cap: { ru: 'Маяк осветил реку.', en: 'The lighthouse lights the river.' },
        bubbles: [{ t: { ru: 'Получилось!', en: 'We made it!' }, x: 56, y: 10, tail: 'l' }] }
    ] }
];

const CARDS = [
  { video: 'falls', t: { ru: 'Гребля и пороги', en: 'Rowing and rapids' },
    d: { ru: 'Руля нет — гребёшь с бортов. Обходи камни, лови огоньки-монеты, слетай с водопадов и горок.', en: 'No rudder: you row from the sides. Dodge rocks, grab glowing coins, shoot down waterfalls and slides.' } },
  { img: 'gp-fish', t: { ru: 'Рыбалка', en: 'Fishing' },
    d: { ru: 'Закидывай удочку с берега или пирса и подсекай по сигналу «Тяни!». Рыбу жарят и сушат — голод не ждёт.', en: 'Cast from the shore or a pier and strike on “Pull!”. Cook and dry your catch — hunger won\'t wait.' } },
  { video: 'fire', t: { ru: 'Костёр и ночь', en: 'Fire and night' },
    d: { ru: 'Руби дрова и корми огонь. Ботов держи рядом: вышел из круга света — Тёмные уже здесь.', en: 'Chop wood and feed the fire. Keep your bots close: step out of the light and the Dark Ones are there.' } },
  { img: { ru: 'gp-shop', en: 'gp-shop-en' }, t: { ru: 'Торговец и улучшения', en: 'Trader and upgrades' },
    d: { ru: 'В каждом лагере торговец: парус, навес, бампер, обшивка и мотор для TURBO. Плот растёт вместе с тобой.', en: 'Every camp has a trader: sail, awning, bumper, hull and a motor for TURBO. Your raft grows with you.' } },
  { raft: true, t: { ru: 'Разрушение и починка', en: 'Damage and repair' },
    d: { ru: 'Камни, льдины и крокодилы ломают плот слоями. Чини молотком прямо на ходу. Попробуй ползунок!', en: 'Rocks, ice floes and crocodiles break the raft layer by layer. Repair it with a hammer on the go. Try the slider!' } },
  { video: 'giant2', t: { ru: 'Маяк', en: 'The Lighthouse' },
    d: { ru: '99 ступеней, 5 факелов-чекпойнтов и гигант за спиной. Не стой на месте — и зажги лампу.', en: '99 steps, 5 torch checkpoints and a giant behind you. Don\'t stand still — and light the lamp.' } }
];
const ZONES = [['zone-forest', { ru: 'Лесной каньон', en: 'Forest canyon' }], ['zone-snow', { ru: 'Снежное ущелье', en: 'Snow gorge' }], ['zone-jungle', { ru: 'Джунгли', en: 'Jungle' }], ['zone-storm', { ru: 'Штормовой перевал', en: 'Storm pass' }]];
const HP = [100, 75, 55, 35, 12];

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const qs = new URLSearchParams(location.search).get('lang');
let lang = ['ru', 'en'].includes(qs) ? qs : (localStorage.getItem('m100-lang') || ((navigator.language || 'ru').startsWith('ru') ? 'ru' : 'en'));
const T = () => UI[lang];
const L = x => (x && typeof x === 'object' && !Array.isArray(x) && ('ru' in x || 'en' in x)) ? x[lang] : x;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const st = { lit: false, raft: { r: 3, c: 0 }, miles: 0 };

// ---------- сборка страницы ----------
function render() {
  document.documentElement.lang = lang;
  document.getElementById('demo').href = 'play/?lang=' + lang;
  document.querySelectorAll('[data-t]').forEach(e => { e.innerHTML = T()[e.dataset.t]; });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#river').setAttribute('aria-label', T().mapAria);
  const wrap = $('#chapters'); wrap.innerHTML = '';
  CH.forEach((c, i) => {
    const sec = el('section', 'chapter' + (c.lamp ? ' ch-lamp' : '') + (c.lamp && st.lit ? ' is-lit' : ''));
    sec.id = 'ch' + c.n; sec.dataset.sky = c.lamp && st.lit ? 'dawn' : c.sky; sec.dataset.mark = '1';
    sec.innerHTML = `<div class="ch-head"><span class="ch-n">${T().chapter} ${c.n}</span><h2>${L(c.title)}</h2></div><div class="page"></div>`;
    if (c.peek) sec.append(peekEl());
    const page = $('.page', sec);
    c.panels.forEach((p, k) => page.append(panel(p, i, k)));
    wrap.append(sec);
  });
  $('#cards').innerHTML = '';
  CARDS.forEach(c => {
    const a = el('article', 'card');
    const media = el('div', 'card-media');
    if (c.video) media.append(video(c.video, L(c.t)));
    if (c.img) media.append(Object.assign(el('img'), { src: `img/${L(c.img)}.webp`, alt: L(c.t), loading: 'lazy', decoding: 'async' }));
    if (c.raft) media.append(raftPanel());
    a.append(media, el('h3', null, L(c.t)), el('p', null, L(c.d)));
    $('#cards').append(a);
  });
  $('#zones').innerHTML = ZONES.map(([img, n]) => `<figure><img src="img/${img}.webp" alt="${L(n)}" loading="lazy" decoding="async"><figcaption>${L(n)}</figcaption></figure>`).join('');
  $('#socials').innerHTML = SOCIALS.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('');
  observeVideos();
  requestAnimationFrame(() => { layoutMarks(); drawMap(); onScroll(); });
}

function video(name, label) {
  const v = el('video');
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `clips/${name}.webp` });
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-label', label);
  v.dataset.src = `clips/${name}.mp4`;
  return v;
}

function panel(p, ci, k) {
  const f = el('figure', 'panel' + (p.wide ? ' wide' : '') + (p.note ? ' note' : '') + (p.after ? ' after' : '') + (p.lampPanel ? ' lamp-panel' : ''));
  f.style.setProperty('--tilt', (((ci * 7 + k * 5) % 5) - 2) * 0.35 + 'deg');
  if (p.note) {
    f.innerHTML = `<blockquote><span class="note-from">${T().noteFrom}</span><p>${L(p.text)}</p><cite>— ${L(p.sign)}</cite></blockquote>`;
    return f;
  }
  if (p.img) f.append(Object.assign(el('img'), { src: `img/${p.img}.webp`, alt: L(p.alt), loading: 'lazy', decoding: 'async' }));
  if (p.video) f.append(video(p.video, L(p.alt)));
  f.append(el('div', 'dots'));
  (p.bubbles || []).forEach(b => {
    const d = el('div', `bubble ${b.kind || 'say'} tail-${b.tail || 'b'}`, L(b.t));
    d.style.left = b.x + '%'; d.style.top = b.y + '%'; f.append(d);
  });
  if (p.lampPanel) {
    const btn = el('button', 'lamp-btn', `<span class="lamp-ico" aria-hidden="true"></span><b>${st.lit ? T().lampDone : T().lampBtn}</b>`);
    btn.type = 'button'; btn.setAttribute('aria-pressed', st.lit);
    btn.addEventListener('click', lightLamp);
    f.append(btn);
  }
  if (p.cap) f.append(el('figcaption', 'caption', L(p.cap)));
  return f;
}

function peekEl() {
  // Тёмный выглядывает из воды, когда ночная глава на экране
  const d = el('div', 'peek'); d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `<div class="peek-head"><i></i><i></i></div><div class="peek-water"></div>`;
  return d;
}

function lightLamp() {
  if (st.lit) return;
  st.lit = true;
  const sec = $('.ch-lamp'); sec.classList.add('is-lit'); sec.dataset.sky = 'dawn';
  const b = $('.lamp-btn', sec); b.setAttribute('aria-pressed', 'true'); $('b', b).textContent = T().lampDone;
  document.body.classList.add('lit');
  onScroll();
  setTimeout(() => $('.panel.after', sec)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }), 900);
}

function raftPanel() {
  const w = el('div', 'raftp');
  w.innerHTML = `<div class="raft-view" role="img" aria-label="${T().raftAria}"></div>
    <div class="raft-ui"><div class="raft-tabs">${T().rafts.map((r, i) => `<button type="button" data-r="${i}">${r}</button>`).join('')}</div>
    <label class="hp"><span>${T().hpLabel} <b>100%</b></span><input type="range" min="0" max="4" step="1" value="${st.raft.c}" aria-label="${T().raftAria}"></label></div>`;
  const view = $('.raft-view', w), tabs = [...w.querySelectorAll('[data-r]')], rng = $('input', w), lbl = $('.hp b', w);
  const upd = () => {
    st.raft.c = +rng.value;
    view.style.backgroundPosition = `${st.raft.c * 25}% ${st.raft.r * 20}%`;
    lbl.textContent = HP[st.raft.c] + '%'; w.dataset.hp = st.raft.c;
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', i === st.raft.r));
  };
  tabs.forEach((t, i) => t.onclick = () => { st.raft.r = i; upd(); });
  rng.oninput = upd; upd();
  w.append(el('div', 'bubble shout tail-l raft-bub', T().hold));
  return w;
}

// видео грузим и играем только на экране
let vio;
function observeVideos() {
  vio?.disconnect();
  vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: '120px' });
  document.querySelectorAll('video').forEach(v => vio.observe(v));
}

// ---------- карта реки ----------
const svg = $('#river'), NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
let geo = null, marks = [];

function sections() { return [...document.querySelectorAll('[data-mark]')]; }
function maxScroll() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }
// отметка главы стоит на той миле, на которой глава окажется вверху экрана
function layoutMarks() {
  marks = sections().map((sec, i) => {
    const top = sec.getBoundingClientRect().top + scrollY;
    return { sec, i, mile: Math.min(100, Math.max(0, (top - 1) / maxScroll() * 100)) };
  });
}

function riverPt(t, g) {
  const along = g.pad + t * (g.len - 2 * g.pad);
  const across = g.mid + g.amp * (Math.sin(t * Math.PI * 2 * 2.2 + 0.4) * 0.7 + Math.sin(t * Math.PI * 2 * 4.7 + 1.3) * 0.3);
  return g.vertical ? [across, along] : [along, across];
}

function markLabel(m) {
  const sec = m.sec;
  if (sec.id === 'top') return '▲';
  if (sec.id === 'gameplay') return '⚙';
  if (sec.id === 'contact') return '★';
  return sec.id.replace('ch', '');
}
function markTitle(m) {
  const sec = m.sec;
  if (sec.id === 'top') return '100 Miles';
  if (sec.id === 'gameplay') return T().gpTitle;
  if (sec.id === 'contact') return T().ctaTitle;
  const c = CH.find(c => 'ch' + c.n === sec.id); return `${T().chapter} ${c.n}: ${L(c.title)}`;
}

function drawMap() {
  const r = svg.getBoundingClientRect();
  const w = Math.max(10, svg.clientWidth || r.width), h = Math.max(10, svg.clientHeight || r.height), vertical = h > w; // без рамки: иначе viewBox ужимается и по краям видна подложка
  const g = geo = { vertical, w, h, len: vertical ? h : w, mid: (vertical ? w : h) / 2, amp: vertical ? w * 0.24 : h * 0.16, pad: vertical ? 24 : 26 };
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.innerHTML = '';
  const defs = s('defs', {});
  // берега по биомам игры (те же цвета и названия, что в мини-карте окна «Рейс не закончен»): 5 зон по 20 миль
  defs.innerHTML = `<pattern id="studs" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3.6" fill="rgba(255,255,255,.13)"/><circle cx="7" cy="7" r="3.6" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="1"/></pattern>`;
  svg.append(defs);
  const ZC = ['#3e8f3a', '#d6e6f2', '#1f6b3c', '#7f7466', '#e3c98a']; // лес · снег · джунгли · плотина/скалы · маяк/побережье (песок)
  for (let z = 0; z < 5; z++) {
    const a = z ? riverPt(z / 5, g) : [0, 0], b = z < 4 ? riverPt((z + 1) / 5, g) : [w, h];
    const box = vertical ? { x: 0, y: z ? a[1] : 0, width: w, height: (z < 4 ? b[1] : h) - (z ? a[1] : 0) } : { x: z ? a[0] : 0, y: 0, width: (z < 4 ? b[0] : w) - (z ? a[0] : 0), height: h };
    const zr = s('rect', { ...box, fill: ZC[z], class: 'zone', 'data-tip': `${T().zoneGo}: ${T().biomes[z]} · ${z * 20}–${z * 20 + 20}` });
    zr.addEventListener('click', () => goMile(z * 20 + 1)); // клик по зоне → к её началу
    svg.append(zr, s('rect', { ...box, fill: 'url(#studs)', 'pointer-events': 'none' }));
    if (vertical || h > 70) {
      const ly = box.y + box.height - 6, rx = vertical ? riverPt(Math.min(1, (z + 1) / 5 - 0.01), g)[0] : 0, right = vertical && rx < w / 2; // подпись — на стороне без реки
      const t = s('text', { class: 'zone-t' + (z === 1 || z === 4 ? ' snow' : ''), x: vertical ? (right ? w - 6 : 6) : box.x + 4, y: vertical ? ly : h - 5, 'text-anchor': right ? 'end' : 'start' });
      t.textContent = T().biomes[z]; svg.append(t);
    }
  }
  svg.append(s('rect', { width: w, height: h, class: 'map-dim', 'pointer-events': 'none' })); // ночью берега темнеют
  let d = ''; for (let i = 0; i <= 120; i++) { const [x, y] = riverPt(i / 120, g); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  const rw = vertical ? Math.min(44, w * 0.2) : h * 0.36; g.rw = rw;
  svg.append(s('path', { d, class: 'r-edge', 'stroke-width': rw + 8 }), s('path', { d, class: 'r-water', 'stroke-width': rw }), s('path', { d, class: 'r-flow', 'stroke-width': 2 }));
  // Тёмные ночью: силуэты варианта D (парят, низ растворён в дымке) выплывают у берегов рядом с плотом, на рассвете уходят
  const sc = vertical ? 1 : Math.min(1, h / 90);
  for (let k = 0; k < 3; k++) {
    const gh = s('g', { class: 'ghost', 'data-k': k });
    gh.innerHTML = `<g transform="scale(${sc.toFixed(2)})"><g class="ghost-b"><ellipse class="ghost-mist" cx="0" cy="9" rx="11" ry="4"/><path class="ghost-body" d="M0 -16C7 -16 10 -10 10 -3C10 4 8 7 6 10C4 8 3 11 1 9C-1 12 -3 8 -5 10C-7 7 -10 4 -10 -3C-10 -10 -7 -16 0 -16Z"/><circle class="ghost-eye" cx="-3.6" cy="-6" r="2"/><circle class="ghost-eye" cx="3.6" cy="-6" r="2"/></g></g>`;
    svg.append(gh);
  }
  // телефонная полоска: точки не налезают друг на друга — каждая следующая не ближе диаметра, сдвиг вдоль реки
  const mr = vertical ? 13 : Math.min(9, Math.max(7, w / 48)); let lastX = -1e9;
  const tOf = x => Math.min(1, Math.max(0, (x - g.pad) / (g.len - 2 * g.pad)));
  marks.forEach((m, i) => {
    let [x, y] = riverPt(m.mile / 100, g);
    if (!vertical) { if (x < lastX + 2 * mr + 2) [x, y] = riverPt(tOf(lastX + 2 * mr + 2), g); lastX = x; y -= rw * 0.42; } // точки — у верхнего края реки, плот — у нижнего
    const side = vertical ? (i % 2 ? 1 : -1) * (rw / 2 + 15) : 0;
    const gx = vertical ? x + side : x, gy = vertical ? y : y;
    const grp = s('g', { class: 'mark', 'data-i': i, transform: `translate(${gx} ${gy})`, tabindex: 0, role: 'link', 'aria-label': markTitle(m) });
    grp.dataset.tip = markTitle(m);
    grp.append(s('circle', { r: mr, class: 'mark-c' }));
    const t = s('text', { class: 'mark-t', 'text-anchor': 'middle', dy: '0.35em' }); t.textContent = markLabel(m); grp.append(t);
    const go = () => m.sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    grp.addEventListener('click', go);
    grp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    svg.append(grp);
  });
  const [lx, ly] = riverPt(1, g);
  const lh = s('g', { class: 'lh', transform: vertical ? `translate(${lx + rw * 0.9} ${ly - 4})` : `translate(${lx + 16} ${ly})` });
  lh.innerHTML = `<circle class="lh-glow" r="20"/><path class="lh-beam" d="M0 -12 L-40 -26 L-40 -2Z"/><path d="M-5 10 L-3 -10 L3 -10 L5 10Z" fill="#e33" stroke="#111" stroke-width="1.5"/><rect class="lh-lamp" x="-4" y="-15" width="8" height="5" stroke="#111" stroke-width="1.5"/>`;
  lh.dataset.tip = T().lhGo; lh.style.cursor = 'pointer'; lh.addEventListener('click', () => goMile(100));
  svg.append(lh);
  const raft = s('g', { id: 'raftG', tabindex: 0, role: 'slider', 'aria-label': T().raftNav, 'aria-valuemin': 0, 'aria-valuemax': 100, 'data-tip': T().raftNav });
  raft.innerHTML = `<circle class="raft-hit" r="${vertical ? 20 : 16}"/><g class="raft-b"><rect x="-11" y="-7" width="22" height="14" rx="2" fill="#d9952b" stroke="#111" stroke-width="2"/><path d="M-11 -2.3H11M-11 2.3H11" stroke="#8a5413" stroke-width="1.4"/><circle cx="-6" cy="0" r="2.6" fill="#ffcc4d" stroke="#111"/><circle cx="1" cy="-3" r="2.4" fill="#ff5b5b" stroke="#111"/><circle cx="5" cy="3" r="2.4" fill="#5fd0ff" stroke="#111"/></g>`;
  svg.append(raft); bindRaft(raft);
  placeRaft();
}

// ---------- карта = навигация: плот — ручка ползунка, точки и зоны — переходы ----------
function goMile(mi, instant) { scrollTo({ top: Math.min(100, Math.max(0, mi)) / 100 * maxScroll(), behavior: instant || reduce ? 'instant' : 'smooth' }); } // instant: иначе html{scroll-behavior:smooth} тянет плот с опозданием
// ближайшая к точке экрана миля на реке
function mileAt(cx, cy) {
  const p = svg.createSVGPoint(); p.x = cx; p.y = cy; const q = p.matrixTransform(svg.getScreenCTM().inverse());
  let best = 0, bd = 1e9; for (let i = 0; i <= 400; i++) { const [x, y] = riverPt(i / 400, geo), d = (x - q.x) ** 2 + (y - q.y) ** 2; if (d < bd) { bd = d; best = i / 4; } }
  return best;
}
function bindRaft(raft) {
  raft.addEventListener('pointerdown', e => {
    e.preventDefault(); raft.setPointerCapture(e.pointerId); raft.classList.add('drag'); hideTip(); raft.focus({ preventScroll: true });
    const mv = ev => goMile(mileAt(ev.clientX, ev.clientY), true);
    const up = () => { raft.classList.remove('drag'); raft.removeEventListener('pointermove', mv); raft.removeEventListener('pointerup', up); raft.removeEventListener('pointercancel', up); };
    raft.addEventListener('pointermove', mv); raft.addEventListener('pointerup', up); raft.addEventListener('pointercancel', up);
  });
  raft.addEventListener('keydown', e => {
    const k = { ArrowDown: 2, ArrowRight: 2, ArrowUp: -2, ArrowLeft: -2, PageDown: 10, PageUp: -10 }[e.key];
    if (k != null) { e.preventDefault(); goMile(st.miles + k, true); } else if (e.key === 'Home') { e.preventDefault(); goMile(0); } else if (e.key === 'End') { e.preventDefault(); goMile(100); }
  });
}
// подсказка с названием раздела при наведении (мышь)
const tip = document.createElement('div'); tip.className = 'map-tip'; tip.hidden = true; document.body.append(tip);
function hideTip() { tip.hidden = true; }
svg.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || svg.querySelector('#raftG.drag')) return hideTip();
  const t = e.target.closest('[data-tip]'); if (!t) return hideTip();
  tip.textContent = t.dataset.tip; tip.hidden = false;
  const r = tip.getBoundingClientRect(); let x = e.clientX + 14, y = e.clientY + 14;
  if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 10; if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 10;
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
});
svg.addEventListener('pointerleave', hideTip);

function placeRaft() {
  if (!geo) return;
  const t = Math.min(1, st.miles / 100), e = 0.004;
  const [x, y] = riverPt(t, geo), [x2, y2] = riverPt(Math.min(1, t + e), geo), [x0, y0] = riverPt(Math.max(0, t - e), geo);
  const rg = $('#raftG'); rg?.setAttribute('transform', `translate(${x} ${geo.vertical ? y : y + geo.rw * 0.32}) rotate(${Math.atan2(y2 - y0, x2 - x0) * 180 / Math.PI})${geo.vertical ? '' : ' scale(.72)'}`); // на полоске плот меньше — не закрывает номер лагеря rg?.setAttribute('aria-valuenow', Math.round(st.miles));
  // Тёмные у берегов: впереди, сбоку и чуть позади плота, по разные стороны реки
  [[0.06, -1], [0.02, 1], [-0.045, -1]].forEach(([dt, side], k) => {
    const tt = Math.min(1, Math.max(0, t + dt)), [gx, gy] = riverPt(tt, geo), [nx, ny] = riverPt(Math.min(1, tt + e), geo), [px, py] = riverPt(Math.max(0, tt - e), geo);
    const l = Math.hypot(nx - px, ny - py) || 1, off = side * (geo.rw / 2 + (geo.vertical ? 13 : 6));
    svg.querySelector(`.ghost[data-k="${k}"]`)?.setAttribute('transform', `translate(${(gx - (ny - py) / l * off).toFixed(1)} ${(gy + (nx - px) / l * off).toFixed(1)})`);
  });
}

// ---------- день и ночь на карте: как в игре, каждый лагерь — ночь (лагеря на 5,2 / 15,2 … 95,2 мили), к маяку — рассвет ----------
const NIGHTS = [-4.8, 5.2, 15.2, 25.2, 35.2, 45.2, 55.2, 65.2, 75.2, 85.2, 95.2];
function mapCycle() {
  const m = st.miles; let p;
  if (m >= 95.2) p = (m - 95.2) / 4.8 * 0.24; // последняя ночь → рассвет у маяка
  else { let k = 0; while (NIGHTS[k + 1] <= m) k++; p = (m - NIGHTS[k]) / (NIGHTS[k + 1] - NIGHTS[k]); }
  const ph = p < 0.08 || p >= 0.9 ? 'night' : p < 0.24 ? 'dawn' : p < 0.7 ? 'day' : 'dusk';
  const d = p < 0.08 ? 1 : p < 0.24 ? 1 - (p - 0.08) / 0.16 : p < 0.7 ? 0 : p < 0.9 ? (p - 0.7) / 0.2 : 1;
  const map = $('#map'); map.dataset.phase = ph; map.dataset.dark = d > 0.6 ? '1' : '0'; map.style.setProperty('--dark', d.toFixed(3));
  $('#phase').textContent = T().phases[ph];
  $('#ckArc')?.setAttribute('stroke-dasharray', `${(p * 100).toFixed(1)} 100`); // заполнение по кругу: сутки от ночи до ночи
}

// ---------- прокрутка: мили, небо, активная отметка ----------
let ticking = false;
function onScroll() {
  ticking = false;
  st.miles = Math.min(100, Math.max(0, scrollY / maxScroll() * 100));
  $('#miles').textContent = Math.max(0, Math.round(100 - st.miles)); // обратный отсчёт до маяка
  mapCycle();
  const mid = innerHeight * 0.45; let cur = sections()[0];
  sections().forEach(sec => { if (sec.getBoundingClientRect().top <= mid) cur = sec; });
  const sky = cur.dataset.sky; document.body.dataset.sky = sky;
  svg.querySelectorAll('.mark').forEach(m => { const i = +m.dataset.i, mk = marks[i]; m.classList.toggle('done', mk && st.miles >= mk.mile - 0.5); m.classList.toggle('here', mk?.sec === cur); });
  document.querySelectorAll('.peek').forEach(p => { const r = p.parentElement.getBoundingClientRect(); p.classList.toggle('in', r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4); });
  placeRaft();
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

function setLang(l) { if (l === lang) return; lang = l; localStorage.setItem('m100-lang', l); render(); }
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

render();
new ResizeObserver(() => { layoutMarks(); drawMap(); onScroll(); }).observe(document.body);
addEventListener('load', () => { layoutMarks(); drawMap(); onScroll(); });

// видео-петля первого экрана: только без prefers-reduced-motion и не на медленной сети / экономии трафика; ошибка → остаётся картинка
(()=>{const v=document.querySelector('.hero-vid');if(!v)return;
  const c=navigator.connection,slow=c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||''));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||slow)return;
  const tall=matchMedia('(max-aspect-ratio:4/5)').matches,n=tall?'hero-tall':'hero';
  v.poster=`img/${n}.webp`;
  // one file, picked by canPlayType (H.264 first: some Chromium builds fail VP9 decode); any error → the picture stays
  const mp4=v.canPlayType('video/mp4; codecs="avc1.640028"'),webm=v.canPlayType('video/webm; codecs="vp9"');if(!mp4&&!webm)return;
  v.addEventListener('playing',()=>v.classList.add('on'),{once:true});
  v.addEventListener('error',()=>v.remove());
  v.src=`video/${n}.${mp4?'mp4':'webm'}`;
  v.preload='auto';v.autoplay=true;v.play()?.catch(()=>{});
  document.addEventListener('visibilitychange',()=>{document.hidden?v.pause():v.play()?.catch(()=>{});});})();
