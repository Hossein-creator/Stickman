// Builds the "WHO LOVES MORE?" couples card deck: print.html (A4, 8 cards per page) and phone.html (one card per screen).
// Render: node render.cjs  -> who-loves-more-print.pdf, who-loves-more-phone.pdf
import fs from 'fs';

const CATS = [
  { id: 'give', name: 'WHO GIVES MORE?', col: '#ff3b4a', q: [
    'Who says "sorry" first after a fight?',
    'Who remembers the small things the other one likes?',
    'Who plans most of our dates?',
    'Who texts first in the morning?',
    'Who gives up more for this relationship?',
    'Who does more of the chores without being asked?',
    'Who is the first to fix things when we drift apart?',
    'Who gives the better surprises?',
    'Who listens more, and who talks more?',
    'Name one thing your partner does that you never thanked them for.',
  ]},
  { id: 'mem', name: 'MEMORIES', col: '#ffb020', q: [
    'What was your first thought when you saw me?',
    'Which date would you relive tomorrow?',
    'When did you know this was more than a crush?',
    'What is our funniest fail together?',
    'Which song makes you think of us?',
    'What is the hardest moment we got through together?',
    'What did I do that made you fall for me?',
    'Which photo of us is your favorite, and why?',
    'What is a tiny moment with me you still think about?',
    'What did you get wrong about me at the start?',
  ]},
  { id: 'honest', name: 'BE HONEST', col: '#3ba7ff', q: [
    'What is one thing I do that annoys you but you never said?',
    'When do you feel most loved by me?',
    'When do you feel ignored by me?',
    'Is there something you need more of from me?',
    'What is a fear about us you never told me?',
    'Do I make you feel safe to be yourself? When not?',
    'What should we stop doing as a couple?',
    'What is one thing you would change about how we fight?',
    'Have you ever felt jealous and kept it quiet?',
    'What do you still not understand about me?',
  ]},
  { id: 'future', name: 'OUR FUTURE', col: '#2ecc71', q: [
    'Where do you see us in 5 years?',
    'What is one dream you want us to reach together?',
    'City, beach or mountains: where would we live?',
    'What tradition do you want us to start?',
    'What do you want our home to feel like?',
    'Which trip do we have to take before we are old?',
    'How should we handle money as a team?',
    'What should never change between us?',
    'What will our kids (or pets) say about us one day?',
    'Finish the sentence: "In ten years we will laugh about..."',
  ]},
  { id: 'dare', name: 'DARE', col: '#b26bff', q: [
    'Look into each other\'s eyes for 60 seconds. No talking.',
    'Give your partner a 2&#8209;minute shoulder massage.',
    'Write 3 things you love about them. Read them out loud.',
    'Recreate your first kiss.',
    'Slow dance to the next song that plays. Anywhere.',
    'Send them a voice message you would usually be too shy to send.',
    'Plan a date for this week in 3 minutes. Go.',
    'Swap phones and set a new lock screen for each other.',
    'Hug for 20 seconds without letting go.',
    'Say "thank you" for one thing they did today.',
  ]},
];

// ---- stickman icons (simple line art, viewBox 0 0 200 110) ----
const fig = (x, y, s = 1, extra = '') => { // standing stickman, feet at y
  const h = 38 * s, hr = 9 * s, t = 34 * s, l = 30 * s, a = 22 * s;
  const hip = y - l, sh = hip - t;
  return `<g ${extra}><circle cx="${x}" cy="${sh - hr - 2 * s}" r="${hr}"/>
  <line x1="${x}" y1="${sh}" x2="${x}" y2="${hip}"/>
  <line x1="${x}" y1="${hip}" x2="${x - 11 * s}" y2="${y}"/><line x1="${x}" y1="${hip}" x2="${x + 11 * s}" y2="${y}"/>
  <line x1="${x}" y1="${sh + 6 * s}" x2="${x - a * .8}" y2="${sh + a}"/><line x1="${x}" y1="${sh + 6 * s}" x2="${x + a * .8}" y2="${sh + a}"/></g>`;
};
const heart = (x, y, s, c) => `<path fill="${c}" stroke="none" transform="translate(${x} ${y}) scale(${s})" d="M0 4 C-6 -4 -16 0 -10 8 L0 18 L10 8 C16 0 6 -4 0 4Z"/>`;
function icon(cat, ink) {
  const c = cat.col;
  const g = `fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
  let body = '';
  if (cat.id === 'give') { // seesaw, one side heavy
    body = `<line x1="40" y1="92" x2="160" y2="64" stroke="${ink}"/><path d="M92 102 L100 80 L108 102Z" fill="${ink}"/>
      <g transform="translate(58 88) rotate(-13)">${fig(0, 0, .95)}</g>${heart(16, 24, 1.2, c)}${heart(30, -14, .8, c)}
      <g transform="translate(142 60) rotate(-13)">${fig(0, 0, .95)}</g>`;
  } else if (cat.id === 'mem') {
    body = `<rect x="45" y="10" width="110" height="80" rx="6" stroke="${c}"/>${fig(82, 80, .95)}${fig(118, 80, .95)}${heart(100, 22, 1, c)}`;
  } else if (cat.id === 'honest') {
    body = `${fig(70, 104, 1.05)}${fig(140, 104, 1.05)}<path d="M88 14 h56 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -10 10 h-36 l-12 10 l2 -10 h-10 a10 10 0 0 1 -10 -10 v-14 a10 10 0 0 1 10 -10z" stroke="${c}"/>
      <line x1="104" y1="31" x2="128" y2="31" stroke="${c}"/>`;
  } else if (cat.id === 'future') {
    body = `<line x1="10" y1="104" x2="190" y2="104" stroke="${ink}"/><circle cx="160" cy="58" r="20" stroke="${c}"/>
      <path d="M150 104 v-22 l14 -12 l14 12 v22" stroke="${c}"/>${fig(62, 104, 1.05)}${fig(94, 104, 1.05)}<line x1="70" y1="62" x2="86" y2="62" stroke="${ink}"/>`;
  } else {
    body = `${fig(100, 104, 1.15)}<line x1="148" y1="18" x2="148" y2="52" stroke="${c}" stroke-width="7"/><circle cx="148" cy="66" r="4" fill="${c}" stroke="none"/>
      <line x1="52" y1="18" x2="52" y2="52" stroke="${c}" stroke-width="7"/><circle cx="52" cy="66" r="4" fill="${c}" stroke="none"/>`;
  }
  return `<svg viewBox="0 -24 200 134" ${g}>${body}</svg>`;
}
function coverArt(ink) { // big seesaw: she sits low with all the hearts, he floats up
  return `<svg viewBox="0 -50 400 270" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <line x1="60" y1="190" x2="340" y2="120"/><path d="M188 212 L200 160 L212 212Z" fill="${ink}"/>
    <g transform="translate(100 182) rotate(-14)">${fig(0, 0, 1.9)}</g><g transform="translate(300 130) rotate(-14)">${fig(0, 0, 1.9)}</g>
    ${heart(30, 40, 2.2, '#ff3b4a')}${heart(52, 0, 1.4, '#ff3b4a')}${heart(14, -8, 1.1, '#ff3b4a')}</svg>`;
}

const cards = [];
CATS.forEach(cat => cat.q.forEach((q, i) => cards.push({ cat, q, n: cards.length + 1 })));

const font = `@font-face{font-family:InterX;src:url(Inter-Black.otf)}`;
function card(c, ink, bg) {
  return `<div class="card" style="--c:${c.cat.col};--ink:${ink};--bg:${bg}">
    <div class="tag">${c.cat.name}</div><div class="ic">${icon(c.cat, ink)}</div>
    <div class="q">${c.q}</div><div class="n">#${String(c.n).padStart(2, '0')} · WHO LOVES MORE?</div></div>`;
}
const cardCss = `.card{background:var(--bg);color:var(--ink);border:3px solid var(--c);border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:5% 7%;box-sizing:border-box;text-align:center;overflow:hidden}
.tag{font-family:InterX;background:var(--c);color:#fff;border-radius:999px;padding:.35em 1em;letter-spacing:.06em}
.ic svg{width:100%;height:100%}.q{font-family:InterX;line-height:1.15}.n{font-family:InterX;opacity:.45;letter-spacing:.08em}`;

// ---- print (A4, 2 x 4 cards) ----
const per = 8, pages = [];
for (let i = 0; i < cards.length; i += per) pages.push(cards.slice(i, i + per));
const rules = `<div class="sheet info"><div class="cover">${coverArt('#111')}
  <h1>WHO LOVES<br>MORE?</h1><p class="sub">50 QUESTIONS & DARES FOR COUPLES</p>
  <div class="how"><b>HOW TO PLAY</b><br>1. Cut out the cards and shuffle them.<br>2. Take turns drawing a card. Read it out loud.<br>
  3. "Who gives more?" cards: both point at the answer on 3... 2... 1...<br>4. Be honest. Listen. No phones during the game.<br>
  5. Can't answer? Do a DARE card instead.</div>
  <div class="legend">${CATS.map(c => `<span style="background:${c.col}">${c.name}</span>`).join('')}</div>
  <p class="brand">SILENT STICKMAN</p></div></div>`;
const print = `<!doctype html><html><head><meta charset="utf-8"><style>${font}
@page{size:A4;margin:0}body{margin:0;font-family:InterX}
.sheet{width:210mm;height:297mm;box-sizing:border-box;padding:10mm;page-break-after:always;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);gap:5mm}
.sheet.info{display:flex;align-items:center;justify-content:center}
.cover{text-align:center;width:150mm}.cover svg{width:120mm}.cover h1{font-size:58pt;line-height:.95;margin:6mm 0 3mm}
.sub{font-size:14pt;letter-spacing:.1em;color:#ff3b4a;margin:0 0 10mm}.how{font-family:Helvetica,Arial,sans-serif;text-align:left;font-size:12pt;line-height:1.7;border:2px solid #111;border-radius:14px;padding:6mm}
.how b{font-family:InterX}.legend{margin-top:8mm;display:flex;flex-wrap:wrap;gap:3mm;justify-content:center}.legend span{color:#fff;border-radius:999px;padding:1.5mm 4mm;font-size:9pt}
.brand{margin-top:10mm;letter-spacing:.3em;font-size:10pt;opacity:.5}
${cardCss}.card{border-style:dashed}.tag{font-size:8pt}.ic{width:34mm;height:19mm}.q{font-size:12.5pt}.n{font-size:6.5pt}
</style></head><body>${rules}${pages.map(p => `<div class="sheet">${p.map(c => card(c, '#111', '#fff')).join('')}</div>`).join('')}</body></html>`;

// ---- phone (1080 x 1920, dark like the reels) ----
const phoneCover = `<div class="ph"><div class="pc">${coverArt('#fff')}<h1>WHO LOVES<br>MORE?</h1><p class="sub">50 QUESTIONS & DARES FOR COUPLES</p>
  <p class="hint">Swipe. Read the card out loud. Both answer.<br>"Who gives more?" cards: point at the answer on 3... 2... 1...</p></div></div>`;
const phone = `<!doctype html><html><head><meta charset="utf-8"><style>${font}
@page{size:1080px 1920px;margin:0}body{margin:0;background:#0d0d10}
.ph{width:1080px;height:1920px;box-sizing:border-box;padding:110px 80px;page-break-after:always;display:flex;background:#0d0d10}
.pc{margin:auto;text-align:center;color:#fff;font-family:InterX}.pc svg{width:760px}.pc h1{font-size:150px;line-height:.95;margin:40px 0 20px}
.sub{color:#ff3b4a;font-size:40px;letter-spacing:.08em}.hint{font-family:Helvetica,Arial,sans-serif;font-size:34px;line-height:1.6;opacity:.75;margin-top:70px}
${cardCss}.card{width:100%;height:100%;border-width:6px;border-radius:48px;padding:110px 80px}.tag{font-size:44px}.ic{width:620px;height:340px}.q{font-size:86px}.n{font-size:30px}
</style></head><body>${phoneCover}${cards.map(c => `<div class="ph">${card(c, '#fff', '#16161b')}</div>`).join('')}</body></html>`;

fs.writeFileSync('print.html', print);
fs.writeFileSync('phone.html', phone);
console.log(cards.length, 'cards');
