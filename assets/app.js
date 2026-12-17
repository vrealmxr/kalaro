{
/* Kalaro product site.
   FORM_ENDPOINT: set to your form backend URL (e.g. https://api.example.com/demo-requests)
   to have the contact form POST JSON there. Left empty, the form validates and offers
   a copy of the request instead of sending it. */
const FORM_ENDPOINT = '';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const ANIM = !!(G && ST) && !RM;
if (ANIM) G.registerPlugin(ST);
if (!ANIM) document.documentElement.classList.add('no-motion');

const fmt = (n, d = 2) => n.toFixed(d).replace('.', ',');
const eur = n => '€' + fmt(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sum = a => a.reduce((t, x) => t + x[1] * (x[2] || 1), 0);
const thou = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ς/g, 'σ');

/* ---------------- data ---------------- */
const MOUS = [['Μελιτζάνες φλάσκες 1,5 kg', 3.45], ['Κιμάς μοσχαρίσιος 1 kg', 10.90], ['Πατάτες 1 kg', 1.30], ['Τομάτα ψιλοκομμένη 400 g', 1.19], ['Κρεμμύδια ξερά 1 kg', 1.29], ['Γάλα φρέσκο 1 l', 1.49], ['Βούτυρο 250 g', 2.89], ['Αλεύρι για όλες τις χρήσεις 1 kg', 1.25], ['Κεφαλοτύρι τριμμένο 200 g', 3.40], ['Αυγά, 6 τεμ.', 2.39], ['Κανέλα ξύλο', 1.15]];
const KOKK = [['Μοσχάρι σπάλα, περίπου 1 kg', 13.90], ['Χυλοπίτες 500 g', 1.79], ['Τομάτα ψιλοκομμένη 400 g ×2', 2.38], ['Πελτές ντομάτας 70 g', 0.69], ['Κρεμμύδια ξερά 1 kg', 1.29], ['Σκόρδο, 3 τεμ.', 0.99], ['Κανέλα ξύλο', 1.15], ['Κεφαλοτύρι τριμμένο 200 g', 3.40]];
const FAKES = [['Φακές ψιλές 500 g', 1.99], ['Κρεμμύδια ξερά 1 kg', 1.29], ['Καρότα 1 kg', 1.19], ['Σκόρδο, 3 τεμ.', 0.99], ['Τομάτα ψιλοκομμένη 400 g', 1.19], ['Δάφνη', 0.95], ['Ξίδι από κρασί 400 ml', 0.89]];
const BUD = [['Γάλα φρέσκο 1 l ×3', 4.47], ['Ψωμί του τοστ', 1.89], ['Αυγά, 10 τεμ.', 3.79], ['Γιαούρτι στραγγιστό 1 kg', 4.29], ['Φέτα ΠΟΠ 400 g', 5.60], ['Κοτόπουλο μπούτια 1,5 kg', 6.90], ['Κιμάς μοσχαρίσιος 1 kg', 10.90], ['Φακές 500 g', 1.99], ['Ρύζι 1 kg', 2.19], ['Μακαρόνια 500 g ×2', 2.38], ['Ντομάτες 1,5 kg', 3.30], ['Αγγούρια, 3 τεμ.', 1.47], ['Πατάτες 2,5 kg', 3.25], ['Μήλα 1,5 kg', 2.85], ['Μπανάνες 1 kg', 1.89], ['Πορτοκάλια 2 kg', 2.98], ['Ελαιόλαδο έξτρα παρθένο 1 l', 9.40], ['Κρεμμύδια 1 kg', 1.29], ['Καφές ελληνικός 194 g', 3.19], ['Χαρτί κουζίνας', 2.40]];
const BUD_TOTAL = sum(BUD);

const DAYS = ['Δευτέρα', 'Τρίτη', 'Τετάρτη'];
const MEALS = ['Πρωινό', 'Μεσημεριανό', 'Βραδινό'];
const PLANS = [
  { name: 'Μεσογειακή', mac: ['2.050', '85 g', '240 g', '78 g'], n: 31, cost: 58.40, d: [
    ['Γιαούρτι με μέλι και βρώμη', 'Φασολάκια λαδερά με φέτα', 'Τσιπούρα σχάρας με χόρτα'],
    ['Φρυγανιές ολικής με ντομάτα', 'Φακές με καστανό ρύζι', 'Ομελέτα με λαχανικά'],
    ['Βρώμη με φρούτα εποχής', 'Κοτόπουλο λεμονάτο με πατάτες', 'Χωριάτικη σαλάτα με ψωμί']] },
  { name: 'Χορτοφαγική', mac: ['1.950', '75 g', '250 g', '70 g'], n: 28, cost: 49.90, d: [
    ['Αυγά με ντομάτα και ψωμί', 'Γεμιστά με ρύζι', 'Σαλάτα κινόα με ρεβίθια'],
    ['Γιαούρτι με βρώμη και μέλι', 'Σπανακόρυζο με λεμόνι', 'Χαλλούμι σχάρας με λαχανικά'],
    ['Τοστ ολικής με τυρί', 'Μπριάμ με φέτα', 'Ρεβιθοκεφτέδες με τζατζίκι']] },
  { name: 'Πλούσια σε πρωτεΐνη', mac: ['2.100', '160 g', '180 g', '70 g'], n: 29, cost: 71.20, d: [
    ['Ομελέτα 3 αυγών με γαλοπούλα', 'Κοτόπουλο με ρύζι και μπρόκολο', 'Σολομός με σαλάτα'],
    ['Γιαούρτι 2% με βρώμη', 'Μοσχάρι με κινόα', 'Τόνος με φασόλια'],
    ['Cottage με φρούτα', 'Μπιφτέκια κοτόπουλου με πατάτα', 'Γαρίδες με κολοκυθάκια']] }
];

const CAKE = [
  ['Αλεύρι σίτου 500 g', 'Μείγμα αλεύρων χωρίς γλουτένη 500 g', 'Περιέχει γλουτένη'],
  ['Αμύγδαλα τριμμένα 100 g', 'Ηλιόσπορος ψίχα 100 g', 'Ξηροί καρποί'],
  ['Baking powder', 'Baking powder χωρίς γλουτένη', 'Μπορεί να περιέχει γλουτένη'],
  ['Πορτοκάλια 1 kg'], ['Αυγά, 6 τεμ.'], ['Ζάχαρη 1 kg'], ['Ηλιέλαιο 1 l']
];

const RECIPES = [
  ['Μουσακάς', '6 μερίδες · 2 ώρες', 14, '#ffe2da', '#b5542a'],
  ['Γεμιστά', '4 μερίδες · 1 ώρα 30′', 13, '#ffe9cc', '#d9452b'],
  ['Παστίτσιο', '8 μερίδες · 1 ώρα 45′', 12, '#fff2c2', '#d99a3a'],
  ['Φασολάδα', '4 μερίδες · 1 ώρα 30′', 9, '#f1ece2', '#e07a2e'],
  ['Σπανακόπιτα', '8 κομμάτια · 1 ώρα 15′', 10, '#e3ead4', '#5e8a2a'],
  ['Κοτόπουλο λεμονάτο', '4 μερίδες · 1 ώρα', 8, '#fff6d6', '#e0b23a'],
  ['Γιουβέτσι', '6 μερίδες · 1 ώρα 40′', 11, '#ffe2da', '#a8402a'],
  ['Σαλάτα κινόα', '2 μερίδες · 20′', 9, '#e6f2dc', '#8fbf4a'],
  ['Γαρίδες σαγανάκι', '4 μερίδες · 35′', 10, '#ffe0d2', '#e8603a'],
  ['Ριζότο μανιταριών', '4 μερίδες · 40′', 9, '#efe9df', '#c9a46a']
];

const STOCK = [
  ['Γάλα φρέσκο', 'κάθε 3 ημέρες', .78, .08],
  ['Αυγά', 'κάθε 6 ημέρες', .85, .3],
  ['Καφές ελληνικός', 'κάθε 12 ημέρες', .9, .55],
  ['Χαρτί υγείας', 'κάθε 2 εβδομάδες', .8, .48],
  ['Απορρυπαντικό πιάτων', 'κάθε 3 εβδομάδες', .7, .52]
];

const NUT = [['Ενέργεια', '70 kcal', 35], ['Λιπαρά', '2 g', 10], ['Υδατάνθρακες', '3,8 g', 19], ['εκ των οποίων σάκχαρα', '3,5 g', 17], ['Πρωτεΐνη', '9 g', 45], ['Αλάτι', '0,1 g', 3]];

/* catalogue used by the list parser (stems are accent-free) */
const CAT = [
  ['γαλοπουλ', 'Γαλοπούλα φέτες 160 g', 2.39], ['γαλα', 'Γάλα φρέσκο 1 l', 1.49], ['ψωμ', 'Ψωμί χωριάτικο 700 g', 1.60],
  ['ντοματ', 'Ντομάτες 1 kg', 2.20], ['φετα', 'Φέτα ΠΟΠ 400 g', 5.60], ['αυγ', 'Αυγά, 10 τεμ.', 3.79],
  ['μπαναν', 'Μπανάνες 1 kg', 1.89], ['απορρυπ', 'Απορρυπαντικό πιάτων 1 l', 2.65], ['νερ', 'Νερό 6×1,5 l', 2.10],
  ['ζυμαρικ|μακαρον|σπαγγετ|πενν', 'Μακαρόνια Νο10 500 g', 1.19], ['ελαιολαδ|λαδι', 'Ελαιόλαδο έξτρα παρθένο 1 l', 9.40],
  ['ρυζ', 'Ρύζι καρολίνα 1 kg', 2.19], ['τονο', 'Τόνος σε νερό 160 g', 1.85], ['καφε', 'Καφές ελληνικός 194 g', 3.19],
  ['ζαχαρ', 'Ζάχαρη 1 kg', 1.29], ['αλευρ', 'Αλεύρι για όλες τις χρήσεις 1 kg', 1.25], ['βουτυρ', 'Βούτυρο 250 g', 2.89],
  ['γιαουρτ', 'Γιαούρτι στραγγιστό 2% 1 kg', 4.29], ['τυροπιτ', 'Τυρόπιτες κατεψυγμένες, 4 τεμ.', 3.90], ['τυρ', 'Τυρί γκούντα φέτες 200 g', 2.49],
  ['κοτοπουλ', 'Κοτόπουλο φιλέτο 1 kg', 8.90], ['κιμα', 'Κιμάς μοσχαρίσιος 1 kg', 10.90], ['πατατ', 'Πατάτες 2,5 kg', 3.25],
  ['κρεμμυδ', 'Κρεμμύδια 1 kg', 1.29], ['σκορδ', 'Σκόρδο, 3 τεμ.', 0.99], ['μηλ', 'Μήλα 1 kg', 1.90],
  ['πορτοκαλ', 'Πορτοκάλια 2 kg', 2.98], ['λεμον', 'Λεμόνια 1 kg', 1.80], ['αγγουρ', 'Αγγούρι', 0.59],
  ['μαρουλ', 'Μαρούλι', 0.89], ['καροτ', 'Καρότα 1 kg', 1.19], ['φακ', 'Φακές 500 g', 1.99],
  ['φασολ', 'Φασόλια μέτρια 500 g', 2.29], ['ρεβιθ', 'Ρεβίθια 500 g', 1.89], ['χαρτι υγει', 'Χαρτί υγείας, 8 ρολά', 3.95],
  ['χαρτι', 'Χαρτί κουζίνας, 2 ρολά', 2.40], ['οδοντοκρεμ', 'Οδοντόκρεμα 75 ml', 2.30], ['σαμπουαν', 'Σαμπουάν 400 ml', 3.60],
  ['μπισκοτ', 'Μπισκότα 225 g', 1.45], ['δημητριακ', 'Δημητριακά ολικής 375 g', 3.20], ['χυμ', 'Χυμός πορτοκάλι 1 l', 1.99],
  ['ζαμπον', 'Ζαμπόν φέτες 160 g', 2.19], ['σαπουν', 'Σαπούνι χεριών 500 ml', 2.10], ['βρωμ', 'Νιφάδες βρώμης 500 g', 1.69],
  ['μελι', 'Μέλι 450 g', 5.90], ['μπροκολ', 'Μπρόκολο 500 g', 1.99], ['σολομ', 'Σολομός φιλέτο 300 g', 7.90],
  ['milk', 'Γάλα φρέσκο 1 l', 1.49], ['bread', 'Ψωμί χωριάτικο 700 g', 1.60], ['egg', 'Αυγά, 10 τεμ.', 3.79], ['water', 'Νερό 6×1,5 l', 2.10],
  ['pasta', 'Μακαρόνια Νο10 500 g', 1.19], ['rice', 'Ρύζι καρολίνα 1 kg', 2.19], ['coffee', 'Καφές ελληνικός 194 g', 3.19], ['banana', 'Μπανάνες 1 kg', 1.89]
].map(([k, n, p]) => [new RegExp(k), n, p]);
const findProduct = s => { const t = norm(s); const m = CAT.find(([r]) => r.test(t)); return m ? [m[1], m[2]] : null; };

/* ---------------- render helpers ---------------- */
const itemsHTML = (arr, show) => {
  const list = show ? arr.slice(0, show) : arr;
  let h = list.map(([n, p]) => `<li><span>${esc(n)}</span><b>${eur(p)}</b></li>`).join('');
  if (show && arr.length > show) h += `<li class="more"><span>και ${arr.length - show} ακόμη</span><b></b></li>`;
  return h;
};
const planHTML = (P, i) => `<div class="scr s${i}">
  <div class="p-chips">${PLANS.map((x, k) => `<span class="${k === i ? 'on' : ''}">${x.name}</span>`).join('')}</div>
  <div class="p-days">${P.d.map((d, k) => `<div class="p-day"><h4>${DAYS[k]}</h4>${d.map((m, j) => `<div class="p-meal"><small>${MEALS[j]}</small>${esc(m)}</div>`).join('')}</div>`).join('')}</div>
  <div class="p-mac"><div><b>${P.mac[0]}</b><small>kcal / ημέρα</small></div><div><b>${P.mac[1]}</b><small>Πρωτεΐνη</small></div><div><b>${P.mac[2]}</b><small>Υδατάνθρακες</small></div><div><b>${P.mac[3]}</b><small>Λιπαρά</small></div></div>
  <div class="p-foot"><span>${P.n} υλικά · ${eur(P.cost)}</span><button class="addall" tabindex="-1">Όλα στο καλάθι</button></div>
</div>`;
const outl = (title, rows) => `<div class="outl"><p><svg><use href="#spark"/></svg>${title}</p><ul>${rows.map(r => r.q ? `<li class="q">${esc(r.q)}</li>` : `<li><span>${esc(r[0])}</span><b>${eur(r[1])}</b></li>`).join('')}</ul></div>`;
const ARW = '<svg class="l-arrow" viewBox="0 0 24 24"><use href="#arrow"/></svg>';

/* ---------------- static renders ---------------- */
$('#heroItems').innerHTML = itemsHTML(MOUS, 5);
$('#heroTotal').textContent = eur(sum(MOUS));
$('#budList').innerHTML = BUD.map(([n, p]) => `<li><span>${esc(n)}</span><b>${eur(p)}</b></li>`).join('');
$('#planStage').innerHTML = PLANS.map(planHTML).join('');
$('#alList').innerHTML = CAKE.map(([a, b, why]) => b
  ? `<li class="bad"><span class="ic">!</span><span class="t"><span class="from"><span class="nm">${esc(a)}</span><small>${esc(why)}</small></span><span class="to">${esc(b)}<small>Κατάλληλο για το προφίλ σας</small></span></span></li>`
  : `<li><span class="ic">✓</span><span class="t"><span>${esc(a)}</span></span></li>`).join('');
$('#hzTrack').innerHTML = RECIPES.map(([n, m, k, bg, c]) => `<div class="rcard" style="--rc:${bg}"><svg style="color:${c}"><use href="#plate"/></svg><h3>${n}</h3><p>${m}</p><span class="rl"><svg><use href="#cart"/></svg>Λίστα · ${k} υλικά</span></div>`).join('')
  + `<div class="rcard more"><h3>Και κάθε άλλη συνταγή που θα ζητήσετε.</h3><p style="opacity:.85">Ελληνική ή διεθνής κουζίνα, για 1 ή για 20 άτομα.</p></div>`;
$('#listStage').innerHTML = [
  `<div class="scr s0"><div class="paper"><span class="pin"></span><p>Γάλα</p><p>Ψωμί</p><p>Ντομάτες 1 κιλό</p><p>Φέτα</p><p><s>Αυγά</s></p><p>Μπανάνες</p><p>Απορρυπαντικό</p></div>${ARW}${outl('6 προϊόντα', [['Γάλα φρέσκο 1 l', 1.49], ['Ψωμί χωριάτικο 700 g', 1.60], ['Ντομάτες 1 kg', 2.20], ['Φέτα ΠΟΠ 400 g', 5.60], ['Μπανάνες 1 kg', 1.89], ['Απορρυπαντικό πιάτων 1 l', 2.65]])}</div>`,
  `<div class="scr s1"><div class="shot"><div class="who"><i></i>Μαμά</div><div class="bub">Πάρε γάλα και 2 τυρόπιτες κατεψυγμένες</div><div class="bub">και καφέ. Και κάτι για γλυκό!</div><small>18:42</small></div>${ARW}${outl('3 προϊόντα + 1 ερώτηση', [['Γάλα φρέσκο 1 l', 1.49], ['Τυρόπιτες κατεψυγμένες ×2', 7.80], ['Καφές ελληνικός 194 g', 3.19], { q: 'Για γλυκό: μπισκότα, σοκολάτα ή παγωτό;' }])}</div>`,
  `<div class="scr s2"><div class="sheet"><div class="bar">λίστα_γραφείου.xlsx</div><table><thead><tr><th>Είδος</th><th>Ποσ.</th></tr></thead><tbody><tr><td>Νερό 1,5 l</td><td>6</td></tr><tr><td>Ζυμαρικά</td><td>4</td></tr><tr><td>Ελαιόλαδο</td><td>1</td></tr><tr><td>Ρύζι</td><td>2</td></tr><tr><td>Τόνος</td><td>6</td></tr></tbody></table></div>${ARW}${outl('5 προϊόντα', [['Νερό 6×1,5 l', 2.10], ['Μακαρόνια 500 g ×4', 4.76], ['Ελαιόλαδο 1 l', 9.40], ['Ρύζι 1 kg ×2', 4.38], ['Τόνος 160 g ×6', 11.10]])}</div>`
].join('');
$('#stockRows').innerHTML = STOCK.map(([n, c]) => `<div class="srow"><span>${esc(n)}<small>${esc(c)}</small></span><span class="sbarw"><i></i></span><span class="st"></span></div>`).join('');
$('#nutRows').innerHTML = NUT.map(([n, v, w]) => `<div class="nr"><span>${esc(n)}</span><i style="--w:${w * 2}%"></i><b>${v}</b></div>`).join('');

/* ---------------- nav ---------------- */
const burger = $('#burger'), links = $('#links');
const closeMenu = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
burger.addEventListener('click', () => {
  const o = !links.classList.contains('open');
  links.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o));
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  closeMenu();
  const h = a.getAttribute('href');
  if (h === location.hash || (h === '#home' && !location.hash)) { e.preventDefault(); window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }
});
$('#fnav').addEventListener('click', e => {
  const a = e.target.closest('[data-go]'); if (!a) return;
  const el = document.getElementById(a.dataset.go);
  window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 60, behavior: RM ? 'auto' : 'smooth' });
});

/* ---------------- page setups ---------------- */
let ctx = null, cleanups = [];
const watch = (els, cb, opts) => {
  const io = new IntersectionObserver(es => es.forEach(e => cb(e)), opts);
  els.forEach(el => io.observe(el)); cleanups.push(() => io.disconnect()); return io;
};
const onScroll = fn => { addEventListener('scroll', fn, { passive: true }); addEventListener('resize', fn); cleanups.push(() => { removeEventListener('scroll', fn); removeEventListener('resize', fn); }); fn(); };

function common(page) {
  if (!ANIM) return;
  const rev = $$('[data-reveal]', page);
  if (rev.length) {
    G.set(rev, { y: 48, opacity: 0 });
    ST.batch(rev, { start: 'top 88%', once: true, onEnter: b => G.to(b, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: .09 }) });
  }
  $$('[data-split]', page).forEach(el => {
    if (!el.dataset.done) {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w + (i < words.length - 1 ? ' ' : ''); el.appendChild(s); });
      el.dataset.done = '1';
    }
    G.fromTo($$('.w', el), { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: .6 } });
  });
  $$('.sub-hero .display, .sub-hero .lead, .sub-hero .kicker, .sub-hero .cta', page).forEach((el, i) => {
    G.from(el, { y: 40, opacity: 0, duration: 1.1, delay: .08 * i, ease: 'power3.out' });
  });
}

/* sticky story: steps on the left drive the stage on the right */
function story(sec) {
  const steps = $$('.step', sec), stage = $('[data-stage]', sec);
  let cur = -1;
  const set = i => { if (i === cur) return; cur = i; stage.dataset.s = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); };
  onScroll(() => {
    const m = innerWidth <= 820;
    let i = 0;
    steps.forEach((s, k) => { const r = s.getBoundingClientRect(); if ((m ? r.top : r.top + r.height * .3) < innerHeight * (m ? .6 : .5)) i = k; });
    set(i);
  });
}

function setupHome(page) {
  $$('[data-story]', page).forEach(story);

  // budget
  const lis = $$('#budList li'), swap = $('#budSwap'), bar = $('#budBar'), sumEl = $('#budSum');
  const budSet = p => {
    const n = Math.min(lis.length, Math.round(p * (lis.length + 2)));
    let s = 0;
    lis.forEach((li, k) => { const on = k < n; li.classList.toggle('in', on); if (on) s += BUD[k][1]; });
    sumEl.textContent = eur(s);
    bar.style.width = Math.min(100, s / 80 * 100) + '%';
    swap.classList.toggle('in', p > .92);
  };
  // allergy
  const bad = $$('#alList li.bad'), alOk = $('#alOk');
  const alSet = p => { const n = Math.floor(p * (bad.length + 1.2)); bad.forEach((li, k) => li.classList.toggle('sw', k < n)); alOk.classList.toggle('in', n > bad.length); };
  // stock
  const rows = $$('#stockRows .srow'), notif = $('#notif');
  const stSet = p => {
    rows.forEach((r, k) => {
      const [, , a, b] = STOCK[k], v = a + (b - a) * p;
      r.querySelector('i').style.width = (v * 100).toFixed(1) + '%';
      r.classList.toggle('low', v < .2);
      r.querySelector('.st').textContent = v < .2 ? 'Τελειώνει' : v < .35 ? 'Σε 2–3 ημέρες' : 'Επαρκεί';
    });
    notif.classList.toggle('in', p > .75);
  };

  if (!ANIM) { budSet(1); alSet(1); stSet(1); return; }

  ctx = G.context(() => {
    common(page);
    // hero intro
    G.from('.hero-in', { y: 36, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out' });
    G.from('#heroPhone', { y: 160, opacity: 0, duration: 1.4, delay: .25, ease: 'power3.out' });
    G.from('.fruit', { scale: .4, opacity: 0, duration: 1.2, delay: .5, stagger: .08, ease: 'back.out(1.6)' });
    $$('.fruit').forEach((f, i) => G.to(f, { rotation: i % 2 ? 8 : -8, duration: 3 + i * .4, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
    const tl = G.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: .5 } });
    tl.to('.hero-copy', { y: -120, opacity: 0, ease: 'none' }, 0)
      .to('#heroStage', { y: -60, scale: 1.08, transformOrigin: '50% 0%', ease: 'none' }, 0);
    $$('.fruit').forEach(f => tl.to(f, { y: (+f.dataset.speed) * 420, ease: 'none' }, 0));
    G.from('#fnav a', { y: 24, opacity: 0, stagger: .06, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '#fnav', start: 'top 90%' } });

    // F1 budget scrub
    budSet(0);
    ST.create({ trigger: '.bud-grid', start: 'top 65%', end: 'bottom 75%', scrub: true, onUpdate: s => budSet(s.progress) });

    // F2 plan stage entrance
    G.from('#planStage', { y: 80, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#f2', start: 'top 70%' } });

    // F3 allergy scrub
    alSet(0);
    G.from('#alCard', { y: 80, rotation: 2, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#f3', start: 'top 70%' } });
    G.from('.tags li', { y: 20, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.tags', start: 'top 90%' } });
    ST.create({ trigger: '#alCard', start: 'top 60%', end: 'bottom 45%', scrub: true, onUpdate: s => alSet(s.progress) });

    // F4 horizontal recipes
    const mm = G.matchMedia();
    mm.add('(min-width: 761px)', () => {
      const track = $('#hzTrack');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#f4', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
      $$('.rcard:not(.more) > svg').forEach(a => G.fromTo(a, { rotation: -40 }, { rotation: 40, ease: 'none', scrollTrigger: { trigger: '#f4', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
    });

    mm.add('(max-width: 820px)', () => {
      $$('.sv > .scr', page).forEach(el => G.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    });

    // F5 lists entrance
    G.from('#listStage', { y: 80, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#f5', start: 'top 70%' } });

    // F6 stock scrub
    stSet(0);
    ST.create({ trigger: '#prVis', start: 'top 75%', end: 'bottom 45%', scrub: true, onUpdate: s => stSet(s.progress) });

    // F7 product
    G.from('#piCard', { y: 80, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#f7', start: 'top 70%' } });
    G.from('#nutRows i', { scaleX: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#nutRows', start: 'top 85%' } });
    G.from('#piCard .msg', { y: 24, opacity: 0, stagger: .5, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '#piCard .msg', start: 'top 92%' } });
    G.fromTo('.pi-img', { rotation: -8, y: 10 }, { rotation: 6, y: -10, ease: 'none', scrollTrigger: { trigger: '#f7', scrub: true } });

    // where
    G.from('.mini', { y: 90, opacity: 0, stagger: .14, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#brands', start: 'top 80%' } });
  }, page);
}

function setupFeatures(page) {
  startDemo();
  if (!ANIM) return;
  ctx = G.context(() => {
    common(page);
    G.from('.demo-grid', { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out', delay: .2 });
    $$('.feat-art svg', page).forEach(s => G.fromTo(s, { y: 50, rotation: -10 }, { y: -40, rotation: 8, ease: 'none', scrollTrigger: { trigger: s.parentElement, scrub: true } }));
  }, page);
}

function setupRetail(page) {
  const kp = $$('.db-kpis b', page);
  if (!kp[0].dataset.v) kp.forEach(b => { b.dataset.v = b.textContent.replace(/\./g, ''); });
  if (!ANIM) return;
  ctx = G.context(() => {
    common(page);
    $$('.bn-art', page).forEach(a => G.fromTo(a, { y: 50, rotation: -12 }, { y: -30, rotation: 10, ease: 'none', scrollTrigger: { trigger: a.parentElement, scrub: true } }));
    kp.forEach(b => { const o = { v: 0 }, to = +b.dataset.v; b.textContent = '0'; G.to(o, { v: to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: '#dboard', start: 'top 80%', once: true }, onUpdate: () => { b.textContent = thou(o.v); } }); });
    G.from('.db-bars i', { scaleX: 0, stagger: .1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.db-bars', start: 'top 85%' } });
    G.from('#dboard', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '#dboard', start: 'top 85%' } });
    const mm = G.matchMedia();
    mm.add('(min-width: 821px)', () => { G.fromTo('#tlFill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 80%', end: 'bottom 55%', scrub: true } }); });
    mm.add('(max-width: 820px)', () => { G.fromTo('#tlFill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 75%', end: 'bottom 50%', scrub: true } }); });
    G.from('.tl-step', { y: 40, opacity: 0, stagger: .15, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '#tl', start: 'top 80%' } });
  }, page);
}

function setupSafety(page) {
  watch([$('#fdCard')], e => { if (e.isIntersecting) setTimeout(() => e.target.classList.add('go'), ANIM ? 500 : 0); }, { threshold: .5 });
  if (!ANIM) return;
  ctx = G.context(() => common(page), page);
}

function setupAbout(page) {
  if (!ANIM) return;
  ctx = G.context(() => {
    common(page);
    $$('.about-art svg').forEach((s, i) => {
      G.from(s, { scale: .3, opacity: 0, duration: 1.2, delay: .3 + i * .12, ease: 'back.out(1.6)' });
      G.to(s, { y: (i % 2 ? -1 : 1) * 60, rotation: (i % 2 ? 12 : -12), ease: 'none', scrollTrigger: { trigger: '.about-hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
  }, page);
}

function setupPlain(page) {
  if (!ANIM) return;
  ctx = G.context(() => common(page), page);
}

/* ---------------- demo ---------------- */
const PRESETS = [
  { q: 'Καλάθι εβδομάδας για 4, έως €80', k: 'bud' },
  { q: 'Χορτοφαγικό πρόγραμμα 3 ημερών', k: 'plan' },
  { q: 'Κέικ χωρίς γλουτένη και ξηρούς καρπούς', k: 'allergy' },
  { q: 'Μουσακάς για 6', k: 'mous' },
  { q: 'Λίστα από φωτογραφία', k: 'photo' },
  { q: 'Τι μου τελειώνει;', k: 'stock' },
  { q: 'Πόση πρωτεΐνη έχει το γιαούρτι 2%;', k: 'prod' }
];
const chat = $('#demoChat'), cartCnt = $('#demoCnt');
let demoRun = 0, cartN = 0;

const plateSvg = c => `<svg class="rc-plate" style="color:${c}"><use href="#plate"/></svg>`;
const addBtn = (n, total) => `<button class="addall" data-n="${n}">Προσθήκη όλων${total != null ? ' · ' + eur(total) : ''}</button>`;
const animItems = arr => arr.map(([n, p, q], i) => `<li style="animation-delay:${.06 * i}s"><span>${esc(n)}${q > 1 ? ' ×' + q : ''}</span><b>${eur(p * (q || 1))}</b></li>`).join('');
const recipe = (title, meta, arr, c) => `<div class="msg a wide"><div class="rc">${plateSvg(c)}<div><b>${title}</b><small>${meta} · Συνταγή από AI</small></div></div><ul class="items">${animItems(arr)}</ul>${addBtn(arr.length, sum(arr))}</div>`;

function answer(k, q) {
  const t = norm(q || '');
  if (!k) {
    if (/διαβητ|χοληστ|πιεσ|φαρμακ|θεραπει/.test(t)) k = 'med';
    else if (/γλουτ|αλλεργ|ξηρο|καρπ/.test(t)) k = 'allergy';
    else if (/προγραμμ|πλανο|διατροφ|χορτοφ|vegan|κετο/.test(t)) k = 'plan';
    else if (/πρωτειν|θερμιδ|συστατικ|ετικετ|γιαουρτ/.test(t)) k = 'prod';
    else if (/τελειων|ξεμειν|ξεχασ|βασικ/.test(t)) k = 'stock';
    else if (/φωτογρ|screenshot|excel|λιστα/.test(t)) k = 'photo';
    else if (/μουσακ/.test(t)) k = 'mous';
    else if (/φακ/.test(t)) k = 'fakes';
    else if (/μοσχ|κοκκιν/.test(t)) k = 'kokk';
    else if (/€|ευρω|budget|εβδομ|καλαθ/.test(t)) k = 'bud';
  }
  switch (k) {
    case 'bud': return `<div class="msg a wide"><b>Εβδομάδα για 4 · έως €80</b><ul class="items">${animItems(BUD.slice(0, 8))}<li class="more"><span>και ${BUD.length - 8} ακόμη</span><b></b></li></ul><p style="margin:6px 0 8px"><b>${eur(BUD_TOTAL)}</b> από €80,00 · μένουν ${eur(80 - BUD_TOTAL)}</p>${addBtn(BUD.length, BUD_TOTAL)}</div><div class="msg a">Η φέτα ΠΟΠ με την ετικέτα του καταστήματος κοστίζει €1,20 λιγότερο. Να την αλλάξω;</div>`;
    case 'plan': { const P = PLANS[1]; return `<div class="msg a">Χορτοφαγικό πρόγραμμα, περίπου ${P.mac[0]} kcal την ημέρα:</div><div class="msg a wide"><div class="plan-mini">${P.d.map((d, i) => `<div><b>${DAYS[i]}</b>${d.map(esc).join(' · ')}</div>`).join('')}</div><p style="margin:4px 0 8px">${P.n} υλικά · ${eur(P.cost)}</p>${addBtn(P.n)}</div><div class="msg a">Τα πλάνα είναι γενικές προτάσεις και δεν αντικαθιστούν τη συμβουλή διαιτολόγου.</div>`; }
    case 'allergy': return `<div class="msg a">Κέικ πορτοκαλιού, προσαρμοσμένο στο προφίλ σας:</div><div class="msg a wide">${CAKE.filter(x => x[1]).map(([a, b]) => `<div class="sw-row"><s>${esc(a)}</s><span>→ ${esc(b)}</span></div>`).join('')}<p style="margin:8px 0;color:#2a8a3a;font-weight:600">Όλα τα υλικά ελέγχθηκαν με την ετικέτα τους.</p>${addBtn(CAKE.length)}</div>`;
    case 'mous': return `<div class="msg a">Μουσακάς για 6 μερίδες:</div>` + recipe('Μουσακάς', '6 μερίδες · 2 ώρες', MOUS, '#b5542a');
    case 'photo': return `<div class="msg a wide"><div class="thumb">Γάλα · Ψωμί · Ντομάτες 1 κιλό · Φέτα · Μπανάνες · Απορρυπαντικό</div><p style="margin:2px 0 6px">Βρήκα 6 είδη στη φωτογραφία:</p><ul class="items">${animItems([['Γάλα φρέσκο 1 l', 1.49], ['Ψωμί χωριάτικο 700 g', 1.60], ['Ντομάτες 1 kg', 2.20], ['Φέτα ΠΟΠ 400 g', 5.60], ['Μπανάνες 1 kg', 1.89], ['Απορρυπαντικό πιάτων 1 l', 2.65]])}</ul>${addBtn(6, 15.43)}</div><div class="msg a">Ανεβάστε και το δικό σας αρχείο .txt ή .csv από τα αριστερά.</div>`;
    case 'stock': return `<div class="msg a wide"><b>Με βάση τις παραγγελίες σας</b><ul class="items"><li><span class="low">Γάλα φρέσκο 1 l · αύριο</span><b>${eur(1.49)}</b></li><li><span class="low">Αυγά, 10 τεμ. · σε 2 ημέρες</span><b>${eur(3.79)}</b></li><li><span>Καφές ελληνικός · σε 5 ημέρες</span><b>${eur(3.19)}</b></li></ul><p style="margin:6px 0 8px">Ελέγξτε αν σας τελειώνουν. Να προσθέσω γάλα και αυγά;</p>${addBtn(2, 5.28)}</div>`;
    case 'prod': return `<div class="msg a wide"><b>Γιαούρτι στραγγιστό 2%, 1 kg</b><p style="margin:6px 0">9 g πρωτεΐνη ανά 100 g, άρα περίπου 18 g σε ένα μπολάκι 200 g.</p><p style="margin:6px 0"><span class="lbl">Αλλεργιογόνα</span>Περιέχει <b>γάλα</b>.</p><p class="note" style="margin:0">Από τη διατροφική δήλωση του προϊόντος.</p></div>`;
    case 'fakes': return `<div class="msg a">Φακές για 3 μερίδες:</div>` + recipe('Φακές σούπα', '3 μερίδες · 1 ώρα', FAKES, '#8a5a2a');
    case 'kokk': return `<div class="msg a">Για 4 μερίδες προτείνω:</div>` + recipe('Μοσχάρι κοκκινιστό με χυλοπίτες', '4 μερίδες · 2 ώρες', KOKK, '#a8402a');
    case 'med': return `<div class="msg a">Για θέματα υγείας δεν δίνω συμβουλές. Συζητήστε το με τον γιατρό ή τον διαιτολόγο σας. Μπορώ να σας δείξω προϊόντα με λιγότερα σάκχαρα ή αλάτι.</div>`;
    default: return `<div class="msg a">Σε αυτή την επίδειξη απαντώ σε συγκεκριμένα παραδείγματα. Δοκιμάστε ένα από τα κουμπιά ή γράψτε, για παράδειγμα, «φακές για 3».</div>`;
  }
}

function show(userText, html) {
  const id = ++demoRun;
  chat.innerHTML = `<div class="msg u"></div><div class="dots"><i></i><i></i><i></i></div>`;
  chat.firstChild.textContent = userText;
  setTimeout(() => {
    if (id !== demoRun) return;
    chat.querySelector('.dots').remove();
    chat.insertAdjacentHTML('beforeend', typeof html === 'function' ? html() : html);
  }, RM ? 0 : 850);
}
function ask(q, k) {
  $$('.chip').forEach(c => c.classList.toggle('on', c.dataset.k === k));
  show(q, () => answer(k, q));
}

$('#demoChips').innerHTML = PRESETS.map(p => `<button type="button" class="chip" data-k="${p.k}">${esc(p.q)}</button>`).join('');
$('#demoChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) ask(b.textContent, b.dataset.k); });
$('#demoForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#demoIn').value.trim(); if (!v) return;
  ask(v, null); $('#demoIn').value = '';
});
chat.addEventListener('click', e => {
  const b = e.target.closest('.addall'); if (!b || b.classList.contains('done')) return;
  cartN += +b.dataset.n; cartCnt.textContent = cartN;
  b.classList.add('done'); b.textContent = `Στο καλάθι · ${b.dataset.n} προϊόντα`;
  const cb = $('#demoCart'); cb.classList.add('bump'); setTimeout(() => cb.classList.remove('bump'), 300);
});

/* list upload: .txt or .csv, one item per line, optional quantity */
const HEADER = /^(ειδοσ|προιον|περιγραφη|item|product|name)$/;
function parseList(text) {
  const out = [];
  text.split(/\r?\n/).slice(0, 60).forEach((line, i) => {
    const cells = line.split(/[;,\t]/).map(c => c.trim()).filter(Boolean);
    if (!cells.length) return;
    let name = cells[0], qty = 1;
    if (i === 0 && HEADER.test(norm(name))) return;
    const qCell = cells.slice(1).find(c => /^\d+([.,]\d+)?$/.test(c));
    if (qCell) qty = Math.max(1, Math.round(parseFloat(qCell.replace(',', '.'))));
    const m = name.match(/^(\d+)\s*[x×*]?\s+(.+)$/i) || name.match(/^(.+?)\s*[x×*]\s*(\d+)$/i);
    if (m) { if (/^\d+$/.test(m[1])) { qty = +m[1]; name = m[2]; } else { name = m[1]; qty = +m[2]; } }
    name = name.replace(/^[-•*.)\s]+/, '').trim();
    if (name) out.push([name, Math.min(Math.max(qty, 1), 99)]);
  });
  return out.slice(0, 30);
}
$('#demoFile').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  $$('.chip').forEach(c => c.classList.remove('on'));
  if (f.size > 200000) { show(f.name, '<div class="msg a">Το αρχείο είναι πολύ μεγάλο για την επίδειξη. Δοκιμάστε μια λίστα έως 200 KB.</div>'); return; }
  const r = new FileReader();
  r.onload = () => {
    const rows = parseList(String(r.result));
    const found = [], miss = [];
    rows.forEach(([n, q]) => { const p = findProduct(n); if (p) found.push([p[0], p[1], q]); else miss.push(n); });
    let h;
    if (!rows.length) h = '<div class="msg a">Δεν βρήκα είδη στο αρχείο. Γράψτε ένα είδος ανά γραμμή.</div>';
    else {
      h = `<div class="msg a wide"><b>Βρήκα ${rows.length} είδη στο αρχείο</b>${found.length ? `<ul class="items">${animItems(found)}</ul>${addBtn(found.length, sum(found))}` : ''}</div>`;
      if (miss.length) h += `<div class="msg a">Δεν είμαι σίγουρος για: ${miss.slice(0, 6).map(esc).join(', ')}${miss.length > 6 ? ' και άλλα' : ''}. Θέλετε να σας δείξω επιλογές;</div>`;
    }
    show(f.name, h);
  };
  r.onerror = () => show(f.name, '<div class="msg a">Δεν μπόρεσα να διαβάσω το αρχείο.</div>');
  r.readAsText(f);
});
let demoStarted = false;
function startDemo() { if (!demoStarted) { demoStarted = true; ask(PRESETS[0].q, PRESETS[0].k); } }

/* ---------------- retailer code copy ---------------- */
$('#copyCode').addEventListener('click', async e => {
  try { await navigator.clipboard.writeText($('#codeTxt').textContent); e.target.textContent = 'Αντιγράφηκε'; }
  catch { e.target.textContent = 'Επιλέξτε και αντιγράψτε'; }
});

/* ---------------- contact ---------------- */
const form = $('#ctForm');
const reqText = () => `Αίτημα demo Kalaro\nΌνομα: ${$('#cName').value}\nEmail: ${$('#cEmail').value}\nΕταιρεία: ${$('#cCo').value}\nΡόλος: ${$('#cRole').value}\nΜήνυμα: ${$('#cMsg').value}`;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#cName').value.trim(), mail = $('#cEmail').value.trim(), co = $('#cCo').value.trim(), okc = $('#cOk').checked;
  const valid = name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) && co && okc;
  $('#ctErr').hidden = !!valid;
  if (!valid) return;
  const send = $('#ctSend');
  let sent = false;
  if (FORM_ENDPOINT) {
    send.disabled = true; send.textContent = 'Αποστολή…';
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email: mail, company: co, role: $('#cRole').value, message: $('#cMsg').value }) });
      sent = res.ok;
    } catch { sent = false; }
    send.disabled = false; send.textContent = 'Αποστολή αιτήματος';
  }
  $('#ctDoneT').textContent = sent ? 'Ευχαριστούμε!' : 'Το αίτημα είναι έτοιμο';
  $('#ctDoneP').textContent = sent ? 'Λάβαμε το αίτημά σας και θα επικοινωνήσουμε σύντομα.' : 'Η αποστολή δεν ολοκληρώθηκε από αυτή τη σελίδα. Αντιγράψτε το αίτημα και στείλτε το με email.';
  $('#ctCopy').hidden = sent;
  $('#ctDone').hidden = false;
});
$('#ctCopy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(reqText()); $('#ctCopy').textContent = 'Αντιγράφηκε'; }
  catch { $('#ctCopy').textContent = 'Η αντιγραφή δεν επιτρέπεται εδώ'; }
});

/* ---------------- router ---------------- */
const SETUP = { home: setupHome, leitourgies: setupFeatures, 'souper-market': setupRetail, asfaleia: setupSafety, etaireia: setupAbout };
const pages = $$('.page');
function route() {
  const key = location.hash.slice(1) || 'home';
  let page = document.getElementById('p-' + key);
  if (!page || !page.classList.contains('page')) page = $('#p-404');
  if (ctx) { ctx.revert(); ctx = null; }
  cleanups.forEach(f => f()); cleanups = [];
  if (ANIM) ST.getAll().forEach(t => t.kill());
  pages.forEach(p => { p.hidden = p !== page; });
  $$('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + key));
  document.title = page.dataset.title || 'Kalaro';
  window.scrollTo(0, 0);
  (SETUP[page.id.slice(2)] || setupPlain)(page);
  if (ANIM) requestAnimationFrame(() => { ST.refresh(); window.scrollTo(0, 0); });
}
try { history.scrollRestoration = 'manual'; } catch (e) {}
addEventListener('hashchange', route);
route();
if (ANIM && document.fonts) document.fonts.ready.then(() => ST.refresh());
}
