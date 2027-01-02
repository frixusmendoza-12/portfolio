{
const $ = id => document.getElementById(id);
const all = s => [...document.querySelectorAll(s)];
const MAIL = 'frixusmendoza12@gmail.com';
const money = n => (n < 0 ? '\u2212' : '') + '$' + Math.abs(n).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const whole = n => (n < 0 ? '\u2212' : '') + '$' + Math.abs(n).toLocaleString('en-US');
const sum = a => a.reduce((x, y) => x + y, 0);
const cents = n => Math.round(n * 100) / 100;
const table = (head, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="${r.c || ''}">${(r.r || r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* ---- tools and questions ---- */
const TOOLS = {
  'Property management': ['AppFolio', 'Rent Manager', 'DoorLoop', 'Buildium'],
  'Accounting': ['QuickBooks Online', 'AR Workflow'],
  'Job and project management': ['ServiceTitan', 'DASH (Next Gear)', 'Wrike', 'Monday.com'],
  'Spreadsheets': ['Google Sheets'],
  'Communication': ['Slack', 'Microsoft Teams', 'Outlook', 'ClarityVoice']
};
const ICONS = {'AppFolio': 'appfolio', 'Rent Manager': 'rentmanager', 'DoorLoop': 'doorloop', 'Buildium': 'buildium', 'QuickBooks Online': 'quickbooks', 'AR Workflow': 'arworkflow', 'ServiceTitan': 'servicetitan', 'DASH (Next Gear)': 'dash', 'Wrike': 'wrike', 'Monday.com': 'monday', 'Google Sheets': 'sheets', 'Slack': 'slack', 'Microsoft Teams': 'teams', 'Outlook': 'outlook', 'ClarityVoice': 'clarityvoice'};
$('tools').innerHTML = Object.entries(TOOLS).map(([k, v]) => `<div><dt>${k}</dt><dd>${v.join(', ')}</dd></div>`).join('');
const chips = Object.values(TOOLS).flat().map(t => `<span><img src="img/tools/${ICONS[t]}.png" alt="" width="40" height="40">${t}</span>`).join('');
$('belt').innerHTML = `<div>${chips}</div><div aria-hidden="true">${chips}</div>`;

const FAQ = [
  {q: 'What property management work can you take on?', k: 'property tenant rent owner draw lease ledger appfolio landlord', a: 'I record tenant receipts and charges, enter and pay bills, process owner draws and management fees, review tenant ledgers and work on lease renewals. I do this in AppFolio today.'},
  {q: 'Which accounting software do you use?', k: 'software tool tools quickbooks qbo app system program servicetitan buildium doorloop manager', a: 'QuickBooks Online is my main accounting software, and I am a certified ProAdvisor. For property management I use AppFolio, Rent Manager, DoorLoop and Buildium. I also work in ServiceTitan, DASH and Google Sheets.'},
  {q: 'Can you clean up books that are behind?', k: 'clean cleanup messy behind duplicate fix reconcile reconciliation bank books bookkeeping', a: 'I have cleaned up duplicate and miscategorized entries and reconciled bank and credit card accounts for several clients. Tell me how far behind the books are and I will tell you where I would start.'},
  {q: 'Can I see your work?', k: 'work sample samples example portfolio report statement', a: 'Yes. The Work samples page has a tenant ledger, owner statement, bank reconciliation, A/R aging and 13-week cash flow. They use fictional companies because client books are confidential.'},
  {q: 'How do I reach you about a role?', k: 'contact hire email reach role job rate price cost available start interview', a: 'Email ' + MAIL + ' with the role, the number of properties and the software you use. We can settle rate, hours and start date from there.'}
];
$('faqs').innerHTML = FAQ.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');

/* ---- work samples: every total is calculated ---- */
const CASH = {
  start: 42000, min: 25000, payroll: 14200, rent: 4800,
  inn: [18500, 21200, 16800, 24500, 17900, 22300, 15400, 26100, 19800, 20500, 17200, 25800, 21000],
  ven: [14800, 11600, 15900, 12400, 16700, 10900, 17300, 12800, 15200, 11900, 16100, 13500, 14400]
};
let bal = CASH.start;
const WEEKS = CASH.inn.map((inn, i) => {
  const d = new Date(2027, 0, 4 + i * 7), open = bal;
  const pay = i % 2 ? CASH.payroll : 0, rent = i % 4 === 0 && i < 12 ? CASH.rent : 0;
  bal = open + inn - CASH.ven[i] - pay - rent;
  return {n: i + 1, d: d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}), open, inn, ven: CASH.ven[i], pay, rent, end: bal};
});
const top = Math.max(...WEEKS.map(w => w.end));
const bars = () => WEEKS.map(w => `<i class="${w.end < CASH.min ? 'low' : ''}" style="height:${w.end / top * 100}%"><b>${w.n}</b></i>`).join('');
$('miniBars').innerHTML = bars();

const DOCS = {
  ledger: {t: 'Tenant ledger', who: 'Maple Court Apartments, Unit 4B', sub: 'November 1 to December 31, 2026', make() {
    let b = 0;
    const rows = [['Nov 1', 'Rent, November', 1450], ['Nov 3', 'Payment received', -1450], ['Dec 1', 'Rent, December', 1450], ['Dec 6', 'Late fee', 50], ['Dec 8', 'Partial payment received', -1000], ['Dec 15', 'Payment received', -500], ['Dec 18', 'Water bill-back', 42.6], ['Dec 22', 'Payment received', -42.6]]
      .map(([d, t, n]) => { b = cents(b + n); return [d, t, n > 0 ? money(n) : '', n < 0 ? money(-n) : '', money(b)]; });
    return {note: `The balance after every line shows when the tenant fell behind, what was added and when it was cleared. It ends at ${money(b)}.`, html: table(['Date', 'Description', 'Charge', 'Payment', 'Balance'], rows)};
  }},
  owner: {t: 'Owner statement', who: 'Maple Court Duplex', sub: 'December 2026', make() {
    const inc = [['Rent, Unit 1', 1450], ['Rent, Unit 2', 1525], ['Late fee, Unit 1', 50]], got = sum(inc.map(x => x[1]));
    const out = [['Management fee, 8% of income', cents(got * .08)], ['Plumbing repair, Unit 2', 185], ['Lawn service', 90]], spent = sum(out.map(x => x[1]));
    const hold = 500, net = cents(got - spent);
    return {note: `The owner can trace ${money(got)} collected to the ${money(net)} draw, with the ${money(hold)} reserve left in place.`, html: table(['Item', 'Amount'], [
      ['Opening reserve', money(hold)], ...inc.map(x => [x[0], money(x[1])]), {c: 'sub', r: ['Total income', money(got)]},
      ...out.map(x => [x[0], money(-x[1])]), {c: 'sub', r: ['Total expenses', money(-spent)]}, ['Owner draw', money(-net)],
      {c: 'sum', r: ['Closing reserve', money(cents(hold + got - spent - net))]}])};
  }},
  rec: {t: 'Bank reconciliation', who: 'Maple Court Operating Account', sub: 'As of December 31, 2026', make() {
    const a = [['Balance per bank statement', 18642.15], ['Deposit in transit, Dec 31', 1450], ['Deposit in transit, Dec 31', 725], ['Outstanding check 1041', -385], ['Outstanding check 1044', -212.4]];
    const k = [['Balance per books', 20244.75], ['Bank service fee, not yet recorded', -25]];
    const x = cents(sum(a.map(r => r[1]))), y = cents(sum(k.map(r => r[1])));
    return {note: `Both sides come to ${money(x)}. The bank fee still needs an entry in the books.`, html: table(['Item', 'Amount'], [
      ...a.map(r => [r[0], money(r[1])]), {c: 'sub', r: ['Adjusted bank balance', money(x)]}, ...k.map(r => [r[0], money(r[1])]), {c: 'sub', r: ['Adjusted book balance', money(y)]}, {c: 'sum', r: ['Difference', money(cents(x - y))]}])};
  }},
  aging: {t: 'A/R aging', who: 'Cedar & Stone Services', sub: 'As of December 31, 2026', make() {
    const r = [['Birch Lane HOA', 2400, 0, 0, 0], ['Coastal Dental', 1150, 860, 0, 0], ['Harbor Cafe', 0, 0, 540, 0], ['Northfield School', 0, 3200, 0, 0], ['Riverside Lofts', 4100, 0, 0, 1275]];
    const tot = [1, 2, 3, 4].map(i => sum(r.map(x => x[i]))), g = sum(tot);
    return {note: `${whole(g)} is owed in total. Riverside Lofts comes first for follow-up: ${whole(tot[3])} is more than 90 days late, and more work is already being billed.`, html: table(['Customer', 'Current', '1\u201330 days', '31\u201390 days', 'Over 90', 'Total'], [
      ...r.map(x => [x[0], ...x.slice(1).map(n => n ? whole(n) : '\u2013'), whole(sum(x.slice(1)))]), {c: 'sum', r: ['Total', ...tot.map(whole), whole(g)]}])};
  }},
  cash: {t: '13-week cash flow', who: 'Cedar & Stone Services', sub: 'Weeks beginning January 4 to March 29, 2027', make() {
    const low = WEEKS.filter(w => w.end < CASH.min), worst = low.reduce((a, b) => b.end < a.end ? b : a);
    return {note: `Cash falls below the ${whole(CASH.min)} minimum in weeks ${low[0].n} to ${low[low.length - 1].n}, with a low of ${whole(worst.end)}. Nine weeks' notice gives the owner time to collect sooner or move a vendor payment.`,
      html: `<div class="bars big" aria-hidden="true">${bars()}</div>` + table(['Week of', 'Opening', 'Cash in', 'Vendors', 'Payroll', 'Rent', 'Closing'], WEEKS.map(w => ({c: w.end < CASH.min ? 'low' : '', r: [w.d, whole(w.open), whole(w.inn), whole(-w.ven), w.pay ? whole(-w.pay) : '\u2013', w.rent ? whole(-w.rent) : '\u2013', whole(w.end)]})))};
  }}
};
$('tabs').innerHTML = Object.entries(DOCS).map(([k, d]) => `<button type="button" role="tab" id="tab-${k}" aria-controls="doc" data-d="${k}">${d.t}</button>`).join('');
const openDoc = k => {
  const d = DOCS[k] || DOCS[k = 'ledger'], m = d.make();
  all('#tabs button').forEach(b => { const on = b.dataset.d === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) $('tabs').scrollLeft = b.offsetLeft - $('tabs').offsetLeft; });
  $('doc').setAttribute('aria-labelledby', 'tab-' + k);
  $('doc').innerHTML = `<header><div><h2>${d.t}</h2><p>${d.who.replace('&', '&amp;')}<br>${d.sub}</p></div><span>Sample</span></header><p class="note">${m.note}</p>${m.html}`;
};
$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openDoc(b.dataset.d); });
$('tabs').addEventListener('keydown', e => {
  const step = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!step) return;
  const t = all('#tabs button'), n = t[(t.indexOf(document.activeElement) + step + t.length) % t.length];
  openDoc(n.dataset.d); n.focus();
});

/* ---- pages ---- */
const views = all('.view');
let started = false;
const setMenu = on => { document.body.classList.toggle('menu', on); $('menu').setAttribute('aria-expanded', on); };
const go = () => {
  if (location.hash && !location.hash.startsWith('#/')) return;
  const [p, q] = location.hash.slice(2).split('?');
  const v = views.find(x => x.id === p) || views[0];
  views.forEach(x => { x.hidden = x !== v; });
  all('.side nav a, .dock a').forEach(a => a.getAttribute('href') === '#/' + v.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (v.id === 'samples') openDoc(new URLSearchParams(q).get('doc') || 'ledger');
  document.title = v.id === 'home' ? 'Frixus Mendoza | Property Management Bookkeeper' : document.querySelector(`.side a[href="#/${v.id}"]`).textContent + ' | Frixus Mendoza';
  setMenu(false);
  if (started) { scrollTo(0, 0); $('main').focus({preventScroll: true}); }
  started = true;
};
addEventListener('hashchange', go);
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); $('main').focus(); });
$('menu').addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));

/* ---- experience filter ---- */
all('.filter button').forEach(b => b.addEventListener('click', () => {
  all('.filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
  all('.jobs article').forEach(j => { j.hidden = b.dataset.f !== 'all' && !j.dataset.g.split(' ').includes(b.dataset.f); });
}));

/* ---- preferences ---- */
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const pref = (id, cls, key) => {
  const set = on => { document.documentElement.classList.toggle(cls, on); $(id).setAttribute('aria-pressed', on); };
  set(store(key) === '1');
  $(id).addEventListener('click', () => { const on = !document.documentElement.classList.contains(cls); set(on); store(key, on ? '1' : '0'); });
};
pref('theme', 'dark', 'fm-dark');
pref('bigger', 'large', 'fm-large');

/* ---- contact ---- */
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const bad = !f.name.trim() ? ['fName', 'Please add your name.'] : !/^\S+@\S+\.\S+$/.test(f.email) ? ['fMail', 'Please add a valid email address so I can reply.'] : !f.msg.trim() ? ['fMsg', 'Please add a few words about the role.'] : null;
  $('err').textContent = bad ? bad[1] : '';
  if (bad) return $(bad[0]).focus();
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(f.need + ': message from ' + f.name.trim())}&body=${encodeURIComponent(`Hi Frixus,\n\n${f.msg.trim()}\n\n${f.name.trim()}\n${f.email}`)}`;
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(MAIL); $('copied').textContent = 'Copied'; } catch { $('copied').textContent = 'Please copy the address above'; }
});

/* ---- quick answers ---- */
const say = (t, me) => { const p = document.createElement('p'); p.textContent = t; if (me) p.className = 'me'; $('log').append(p); $('log').scrollTop = 1e6; };
const reply = q => {
  const words = q.toLowerCase().match(/[a-z]+/g) || [];
  const best = FAQ.map(f => ({f, n: words.filter(w => w.length > 2 && f.k.split(' ').includes(w)).length})).sort((a, b) => b.n - a.n)[0];
  return best.n ? best.f.a : `I don't have an answer for that here. Please email ${MAIL}.`;
};
const ask = on => { $('ask').hidden = !on; $('askBtn').setAttribute('aria-expanded', on); if (on) { if (!$('log').children.length) say('Hi! Ask about services, software, work samples or how to get in touch.'); $('askIn').focus(); } else $('askBtn').focus(); };
$('askBtn').addEventListener('click', () => ask($('ask').hidden));
$('askClose').addEventListener('click', () => ask(false));
$('askForm').addEventListener('submit', e => { e.preventDefault(); const q = $('askIn').value.trim(); if (!q) return; say(q, true); say(reply(q)); $('askIn').value = ''; });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('ask').hidden) ask(false); setMenu(false); } });

go();
}
