// ---------- SUPABASE & CONTACT CONFIG ----------
const SUPABASE_URL = 'https://byehaqrqpvohemtmytff.supabase.co';
const SUPABASE_KEY = 'sb_publishable_sRNz8diA13dMn3poJwyyOQ_N-y5F5JG';
const CONTACT = {
  wa: '918369395590',
  wa2: '+91 91677 31663',
  mail: 'duodomainweb@gmail.com',
  cal: '' // paste your Cal.com / Calendly link here, e.g. 'https://cal.com/yourname/15min' (button + chatbot action appear automatically)
};

// ---------- CHATBOT CONFIG (18+ English & Hinglish Rules) ----------
const BOT_CONFIG = {
  greeting: 'Hey! 👋 I’m the DuoDomain assistant. Ask me about timelines, live demos, UPI/WhatsApp setup, or anything about your website.',
  chips: ['Timeline?', 'Live Work', 'UPI & WhatsApp', 'Book Free Call'],
  rules: [
    {
      keys: ['hi', 'hello', 'hey', 'hii', 'namaste', 'hlo', 'yo', 'good morning', 'good evening', 'bro', 'bhai'],
      reply: 'Hey there! Welcome to DuoDomain. What kind of business website or automation are you looking to build?',
      action: null
    },
    {
      keys: ['starter', 'landing page', 'single page', 'basic site', 'basic website', 'portfolio site'],
      reply: 'Our Starter Website is a clean, fast landing or portfolio website delivered in 5–7 days, including mobile design and free setup.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['business website', 'business plan', 'company site', 'multi page', 'corporate'],
      reply: 'Our Business Website includes multi-page layouts, WhatsApp lead capture, SEO basics, and launches in 7–10 days.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['ecommerce', 'e-commerce', 'online store', 'shop', 'catalog', 'sell online', 'dukaan', 'store'],
      reply: 'Our E-Commerce Store includes a full product catalog, direct UPI/Razorpay checkout, and WhatsApp order alerts—live in 10–14 days.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['price', 'pricing', 'cost', 'rate', 'rates', 'kitna', 'charge', 'budget', 'package', 'plan', 'paisa', 'rupees'],
      reply: 'Every project is quoted to your requirements. Book a free 15-minute call and the founders will share a quote.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['time', 'timeline', 'days', 'din', 'fast', 'urgent', 'launch', 'delivery', 'kab', 'kab tak', 'kitne din', 'how long'],
      reply: 'Starter sites go live in 5–7 days, Business websites in 7–10 days, and E-Commerce stores in 10–14 working days.',
      action: { label: 'See 4-Step Process ↓', href: '#process' }
    },
    {
      keys: ['work', 'portfolio', 'project', 'projects', 'demo', 'sample', 'example', 'clients', 'banayi', 'dikhao', 'dualframe', 'rsw', 'live work'],
      reply: 'DualFrame Studio (media portfolio) is live right now, and RSW Nutrition (supplement store with UPI checkout) is in development. Check out DualFrame live below!',
      action: { label: 'Visit DualFrame Live ↗', href: 'https://dualframe-site-seven.vercel.app', external: true }
    },
    {
      keys: ['upi', 'razorpay', 'payment', 'checkout', 'gateway', 'pay', 'gpay', 'phonepe', 'card'],
      reply: 'We integrate direct Razorpay and UPI checkout so customers can pay seamlessly via GPay, PhonePe, or cards.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['whatsapp', 'wa', 'alerts', 'order alerts', 'whatsapp api', 'whatsapp automation'],
      reply: 'We connect WhatsApp Automation for instant lead notifications, automated replies, and order alerts straight to your phone.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['bot', 'chatbot', 'ai', 'automation', 'automate', 'assistant', '24/7', 'auto reply'],
      reply: 'Just like this assistant! We build custom Web + WhatsApp AI chatbots for FAQs, lead capture, and bookings.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['domain', 'hosting', 'server', 'vercel', 'ssl', 'setup', 'cloud', 'buy', 'kharidna'],
      reply: 'You can bring your own domain or we handle domain, SSL, and fast cloud hosting end-to-end. Setup is currently free for early clients!',
      action: null
    },
    {
      keys: ['payment terms', 'advance', 'installment', 'emi', 'structure', 'milestone', '50%', 'kaise pay'],
      reply: 'Simple 50-50 structure — 50% advance to kick off, and the remaining 50% only after your final approval before live launch.',
      action: null
    },
    {
      keys: ['source code', 'code', 'source', 'ownership', 'github', 'repo', 'malik', 'own', 'transfer'],
      reply: '100% ownership. On handover, you get the complete source code repository and full control—zero lock-in.',
      action: null
    },
    {
      keys: ['discount', 'kam', 'bargain', 'offer', 'cheap', 'sasta', 'free', 'deal', 'concession'],
      reply: 'Early clients already get free domain + hosting setup and 30-day support! Share your exact requirements on WhatsApp and the founders will give you the best possible quote.',
      action: { label: 'Ask Founders on WhatsApp ↗', href: 'https://wa.me/' + CONTACT.wa, external: true }
    },
    {
      keys: ['gym', 'fitness', 'studio', 'restaurant', 'cafe', 'cloud kitchen', 'kitchen', 'clinic', 'doctor', 'salon', 'coaching', 'institute', 'business', 'startup', 'clothing'],
      reply: 'We build custom mobile-first sites for gyms, studios, shops, clinics, and coaching institutes—with catalogs, booking forms, and WhatsApp leads. Want a free 15-min demo?',
      action: { label: 'Book Free Demo ↓', href: '#contact' }
    },
    {
      keys: ['redesign', 'slow', 'old', 'speed', 'boost', 'upgrade', 'fix', 'purani', 'revamp'],
      reply: 'We overhaul slow or outdated websites to load in under 2 seconds with clean modern UI and mobile responsiveness.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['seo', 'google', 'rank', 'ranking', 'search', 'analytics', 'traffic', 'maps', 'gmb'],
      reply: 'We set up on-page SEO, Google Search Console, Analytics, and Google Business Profile so local customers actually find you.',
      action: null
    },
    {
      keys: ['support', 'maintenance', 'care', 'update', 'edit', 'change', 'bug', 'admin', 'panel', 'baad mein'],
      reply: 'Every launch includes 30 days of free support (text/image updates & bug fixes). After that, we offer flexible on-demand or monthly care plans.',
      action: null
    },
    {
      keys: ['mumbai', 'location', 'where', 'kaha', 'city', 'india', 'delhi', 'pune', 'bangalore', 'meet', 'offline'],
      reply: 'We’re based in Mumbai and work with clients across India (and globally) over quick WhatsApp and video calls.',
      action: null
    },
    {
      keys: ['founder', 'founders', 'team', 'who', 'kaun', 'agency', 'trust', 'duodomain'],
      reply: 'DuoDomain is a two-founder studio (Engineering + Design). You always talk directly to the people building your site—no middlemen.',
      action: null
    },
    {
      keys: ['book free call', 'call', 'book', 'meeting', 'consult', 'consultation', 'contact', 'number', 'phone', 'email', 'talk', 'baat'],
      reply: 'Book a free 15-minute consultation or demo directly with us! Fill the form below or ping us straight on WhatsApp.',
      action: { label: 'Book Free Call ↓', href: '#contact' }
    },
    {
      keys: ['thanks', 'thank', 'thx', 'shukriya', 'dhanyawad', 'ok', 'okay', 'cool', 'great', 'nice', 'bye'],
      reply: 'Anytime! Feel free to message us on WhatsApp whenever you’re ready to build. 🚀',
      action: null
    }
  ],
  fallback: 'Great question! Let the founders answer that directly so you get an accurate reply.'
};

// ---------- HELPERS ----------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast = t => {
  const e = $('#toast');
  e.textContent = t;
  e.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.classList.remove('show'), 2400);
};
$('#yr').textContent = new Date().getFullYear();

// ---------- LIGHT/DARK THEME TOGGLE (Defaults to Dark Mode) ----------
let currentTheme = 'dark';
try {
  const savedTheme = localStorage.getItem('duodomain_theme');
  currentTheme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
} catch (_) {
  currentTheme = 'dark';
}

const sunIcon = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const moonIcon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';

function applyTheme(save = true) {
  document.documentElement.dataset.theme = currentTheme;
  $('#thi').innerHTML = currentTheme === 'dark' ? sunIcon : moonIcon;
  if (save) { try { localStorage.setItem('duodomain_theme', currentTheme); } catch (_) {} }
}

$('#th').addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(true);
});

// Mobile Nav Drawer
$('#bg').addEventListener('click', e => {
  const o = $('#nav').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(o));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  $('#nav').classList.remove('open');
  $('#bg').setAttribute('aria-expanded', 'false');
}));

applyTheme(false);

// ---------- HERO INTERACTIVE SPLIT-TEXT REVEAL + COLOR SHIFT ----------
(() => {
  const heroSplit = $('#heroSplit');
  const heroSection = heroSplit ? heroSplit.closest('.hero') : null;
  if (!heroSplit || !heroSection) return;

  const PAIRS_LIGHT = [
    [[37, 99, 235],   [200, 138, 20]],  // Electric Blue & Warm Amber
    [[124, 58, 237],  [8, 145, 178]],   // Violet & Cyan
    [[5, 150, 105],   [234, 88, 12]],   // Emerald & Coral
    [[217, 119, 6],   [79, 70, 229]],   // Royal Gold & Indigo
    [[37, 99, 235],   [200, 138, 20]]   // Loop back
  ];
  const PAIRS_DARK = [
    [[96, 165, 250],  [245, 158, 11]],  // Electric Blue & Amber
    [[167, 139, 250], [34, 211, 238]],  // Violet & Cyan
    [[52, 211, 153],  [251, 146, 60]],  // Emerald & Coral
    [[251, 191, 36],  [129, 140, 248]], // Royal Gold & Indigo
    [[96, 165, 250],  [245, 158, 11]]   // Loop back
  ];

  const lerp = (a, b, t) => Math.round(a + (b - a) * t);
  const mixRgb = (c1, c2, t) => `rgb(${lerp(c1[0], c2[0], t)}, ${lerp(c1[1], c2[1], t)}, ${lerp(c1[2], c2[2], t)})`;

  function updateSplit(clientX) {
    const rect = heroSplit.getBoundingClientRect();
    if (!rect.width) return;
    const raw = (clientX - rect.left) / rect.width;
    const pct = Math.max(0.03, Math.min(0.97, raw));

    heroSplit.classList.remove('idle');
    heroSection.style.setProperty('--split', (pct * 100).toFixed(2) + '%');

    const pairs = currentTheme === 'dark' ? PAIRS_DARK : PAIRS_LIGHT;
    const scaled = pct * (pairs.length - 1);
    const idx = Math.min(pairs.length - 2, Math.floor(scaled));
    const localT = scaled - idx;

    heroSection.style.setProperty('--hero-l', mixRgb(pairs[idx][0], pairs[idx + 1][0], localT));
    heroSection.style.setProperty('--hero-r', mixRgb(pairs[idx][1], pairs[idx + 1][1], localT));
  }

  function resetSplit() {
    heroSplit.classList.add('idle');
    heroSection.style.removeProperty('--split');
    heroSection.style.removeProperty('--hero-l');
    heroSection.style.removeProperty('--hero-r');
  }

  heroSplit.addEventListener('pointermove', e => updateSplit(e.clientX));
  heroSplit.addEventListener('pointerdown', e => updateSplit(e.clientX));
  heroSplit.addEventListener('pointerleave', resetSplit);
})();

// ---------- WORK / PORTFOLIO SECTION ----------
const WORK = [
  {
    id: 'dualframe',
    n: 'DualFrame Studio',
    c: 'media',
    cat: 'Photography & Media',
    live: true,
    url: 'https://dualframe-site-seven.vercel.app',
    tags: ['Next.js', 'CDN media', 'Photo/Video Toggle'],
    ch: 'Heavy high-resolution video reels caused slow mobile loads and visitor drop-offs.',
    so: 'A fast Next.js portfolio with cloud CDN media delivery and an instant photo/video toggle.',
    tg: 'Live on Vercel with crisp mobile playback and fast load times.'
  },
  {
    id: 'rsw',
    n: 'RSW Nutrition',
    c: 'shop',
    cat: 'Gym & Supplement Retail',
    live: false,
    url: '',
    tags: ['Catalog', 'UPI', 'WhatsApp alerts'],
    ch: 'Manual WhatsApp order-taking creates delays and missed evening inquiries.',
    so: 'A structured product catalog with direct UPI checkout and automated WhatsApp order alerts.',
    tg: 'Quick UPI checkout and automated WhatsApp order alerts.'
  }
];
const TABS = [['all', 'All'], ['shop', 'E-Commerce'], ['media', 'Media']];
let flt = 'all';

function renderWork() {
  $('#tabs').innerHTML = TABS.map(t => `<button role="tab" aria-selected="${t[0] === flt}" data-f="${t[0]}">${t[1]}</button>`).join('');
  const list = WORK.filter(w => flt === 'all' || w.c === flt);

  $('#cards').innerHTML = list.map(w => `
    <article class="card">
      <div class="card-inner">
        <div class="frame" data-open="${w.id}" role="button" tabindex="0" aria-label="View ${w.n} details">
          <div class="bar"><i></i><i></i><i></i><span>${w.live ? 'dualframe-site-seven.vercel.app' : 'in-development'}</span></div>
          ${w.live && w.url ? `
            <div class="live-preview">
              <div class="live-cover" aria-hidden="true">
                <div class="lc-brand">DUAL<b>FRAME</b> STUDIO</div>
                <div class="lc-pill"><span class="on">Photo</span><span>Video</span></div>
                <div class="lc-cap">Loading live preview...</div>
              </div>
              <iframe src="${w.url}" title="${w.n} live preview" loading="lazy" tabindex="-1" onload="this.style.opacity=1"></iframe>
            </div>
          ` : `
            <div class="mk">
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px"><u style="height:40px"></u><u style="height:40px"></u><u style="height:40px"></u><u style="height:40px"></u></div>
              <u style="width:62%"></u>
              <u style="width:36%;height:15px;border-radius:99px;background:var(--accent-2);opacity:.75"></u>
            </div>
          `}
        </div>
        <div class="card-meta">
          <span class="status${w.live ? ' live' : ''}">${w.live ? 'Live' : 'In development'}</span>
        </div>
        <h3 data-open="${w.id}">${w.n}</h3>
        <p>${w.cat}</p>
        <div class="tech">${w.tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
        <div class="card-actions">
          ${w.url ? `<a class="btn" href="${w.url}" target="_blank" rel="noopener">Visit Live Site ↗</a>` : ''}
          <button class="btn g" type="button" data-open="${w.id}">Project Details</button>
        </div>
      </div>
    </article>
  `).join('') + (flt === 'all' ? `
    <div class="ghost">
      <h3>Your project here</h3>
      <p style="margin:0;color:var(--mut)">More projects launching soon. Want to be our next featured build? Ask about our early-client offer.</p>
      <a class="btn g s" style="align-self:flex-start" href="#contact">Ask about the offer</a>
    </div>
  ` : '');

  $$('#tabs button').forEach(b => b.addEventListener('click', () => { flt = b.dataset.f; renderWork(); }));
  $$('[data-open]').forEach(el => {
    el.addEventListener('click', () => openWork(el.dataset.open));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWork(el.dataset.open); } });
  });
  scalePreviews();
  bindCardTilt();
}

function scalePreviews() {
  $$('.live-preview').forEach(box => {
    const iframe = box.querySelector('iframe');
    if (!iframe) return;
    iframe.style.transform = `scale(${box.clientWidth / 1280})`;
  });
}

function bindCardTilt() {
  if (reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  $$('.card').forEach(card => {
    const inner = card.querySelector('.card-inner');
    if (!inner || inner.dataset.tiltBound) return;
    inner.dataset.tiltBound = '1';

    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-ny * 6).toFixed(2);
      const ry = (nx * 7).toFixed(2);
      inner.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      inner.style.setProperty('--glare-x', ((nx + 0.5) * 100).toFixed(1) + '%');
      inner.style.setProperty('--glare-y', ((ny + 0.5) * 100).toFixed(1) + '%');
    });

    card.addEventListener('pointerleave', () => { inner.style.transform = ''; });
  });
}

function openWork(id) {
  const w = WORK.find(x => x.id === id);
  if (!w) return;
  $('#dc').innerHTML = `
    <span class="status${w.live ? ' live' : ''}" style="margin-bottom:10px">${w.live ? 'Live' : 'In development'}</span>
    <h3>${w.n}</h3>
    <p>${w.cat}</p>
    <h4>The challenge</h4><p>${w.ch}</p>
    <h4>What we’re building</h4><p>${w.so}</p>
    <h4>${w.live ? 'Live result' : 'Target outcome'}</h4><p>${w.tg}</p>
    <div class="dlg-actions">
      ${w.url ? `<a class="btn s" href="${w.url}" target="_blank" rel="noopener">Visit Live Site ↗</a>` : ''}
      <button class="btn g s" type="button" id="dx">Close</button>
    </div>
  `;
  $('#dx').addEventListener('click', () => $('#dlg').close());
  $('#dlg').showModal();
}
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') e.target.close(); });
addEventListener('resize', scalePreviews);
renderWork();

// ---------- SERVICES SECTION (Clean Minimal 6-Card Grid) ----------
const SERVICES = [
  ['Websites for local businesses', 'A landing page or a multi-page site, tested on a real phone before we call it done.', '5–7 days'],
  ['Online stores', 'Product catalogue, UPI and card checkout, and a WhatsApp ping for every order.', '10–14 days'],
  ['WhatsApp & payment wiring', 'Lead alerts, auto-replies, Razorpay and UPI connected to the site you already have.', 'Add-on'],
  ['Redesign & speed', 'A slow or dated site rebuilt to load in under 2 seconds on mobile data.', 'Free audit'],
  ['Chatbots', 'A bot like the one on this page, trained on your FAQs, prices and booking flow.', 'Add-on'],
  ['SEO & analytics', 'Search Console, Analytics and Google Business Profile set up so local customers can find you.', 'Add-on']
];
$('#sg').innerHTML = SERVICES.map((s, i) => `
  <a class="sv" href="#contact">
    <span class="sv-n">0${i + 1}</span>
    <h3>${s[0]}</h3>
    <p>${s[1]}</p>
    <span class="sv-meta">${s[2]}<i aria-hidden="true">→</i></span>
  </a>
`).join('');

// ---------- FOUNDERS (fill names to show the section + nav link) ----------
const FOUNDERS = [
  { name: '', role: 'Engineering', bio: 'Builds the frontend, integrations and automation.', link: '', linkLabel: 'LinkedIn' },
  { name: '', role: 'Design', bio: 'Designs layouts, brand and the conversion flow.', link: '', linkLabel: 'LinkedIn' }
];
(() => {
  const list = FOUNDERS.filter(f => f.name && f.name.trim());
  if (!list.length) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  $('#fg').innerHTML = list.map(f => `
    <article class="fo">
      <div class="fo-av" aria-hidden="true">${esc(f.name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase())}</div>
      <div>
        <h3>${esc(f.name)}</h3>
        <small>${esc(f.role)}</small>
        <p>${esc(f.bio)}</p>
        ${/^https:\/\//.test(f.link || '') ? `<a href="${esc(f.link)}" target="_blank" rel="noopener">${esc(f.linkLabel || 'Profile')} ↗</a>` : ''}
      </div>
    </article>
  `).join('');
  $('#founders').hidden = false;
  $('#navFounders').hidden = false;
})();

// ---------- PROCESS SECTION (Scroll-Drawn Timeline) ----------
const PROCESS = [
  ['Discovery & Scope', 'Days 1–2', 'We align on your business goals, target audience, and required integrations.', 'Deliverable: Clear written scope with pages, timeline, and features.'],
  ['Design & Architecture', 'Days 3–4', 'Clean, mobile-first layouts tailored to your brand identity and conversions.', 'Deliverable: Clickable mobile & desktop layouts for your approval.'],
  ['Engineering & Integrations', 'Days 5–8', 'Fast frontend engineering, WhatsApp alerts, UPI/Razorpay checkout, and SEO basics.', 'Deliverable: Live staging link you can test on your own phone.'],
  ['Launch & Handover', 'Days 9–10', 'Speed optimization, domain & SSL connection, live deployment, and handover.', 'Deliverable: Live website, 30-day support, and 100% source code ownership.']
];
$('#tl').innerHTML = PROCESS.map((p, i) => `
  <button class="st" type="button" aria-expanded="${i === 0}" data-i="${i}">
    <span>0${i + 1}</span>
    <b>${p[0]}</b>
    <small>${p[1]}</small>
  </button>
`).join('');
function selectStep(i) {
  $$('.st').forEach((b, j) => b.setAttribute('aria-expanded', String(i === j)));
  $('#pd').innerHTML = `<b style="font-family:var(--d);font-size:1.22rem">${PROCESS[i][0]} (${PROCESS[i][1]})</b><p style="margin:8px 0;color:var(--mut)">${PROCESS[i][2]}</p><p style="color:var(--accent-1);margin:0;font-weight:600">${PROCESS[i][3]}</p>`;
}
$$('.st').forEach(b => b.addEventListener('click', () => selectStep(+b.dataset.i)));
selectStep(0);

(() => {
  const procSec = $('#process');
  const bar = $('#prog i');
  const steps = $$('.st');
  if (!procSec || !bar) return;

  function updateScrollTimeline() {
    if (reduce) {
      bar.style.width = '100%';
      steps.forEach(s => s.classList.add('drawn'));
      return;
    }
    const r = procSec.getBoundingClientRect();
    const vh = innerHeight || 800;
    const total = r.height + vh * 0.45;
    const passed = vh * 0.72 - r.top;
    const ratio = Math.max(0, Math.min(1, passed / Math.max(1, total)));
    bar.style.width = (ratio * 100).toFixed(1) + '%';

    steps.forEach((st, idx) => {
      st.classList.toggle('drawn', ratio >= idx / steps.length);
    });
  }

  addEventListener('scroll', updateScrollTimeline, { passive: true });
  addEventListener('resize', updateScrollTimeline, { passive: true });
  updateScrollTimeline();
})();

// ---------- FAQ ACCORDION ----------
const FAQS = [
  ['Can you really launch in 7–10 days?', 'Yes. Because you work directly with the founding engineer and designer—no account managers or slow handoffs—most business sites go live in 7–10 working days.'],
  ['Do you handle domain and hosting?', 'You can bring your own domain or we handle domain purchase, SSL, and fast cloud hosting end-to-end. Setup is free for early clients.'],
  ['Can you integrate UPI, Razorpay, and WhatsApp?', 'Yes. We connect Razorpay/UPI checkout for instant payments and WhatsApp Business automation for real-time lead and order alerts.'],
  ['Will I own the source code?', '100%. On final handover, you receive the complete source code repository and full ownership with zero vendor lock-in.'],
  ['What happens after launch?', 'Every project includes 30 days of free post-launch support for bug fixes and minor text/image tweaks. After that, you can opt for on-demand updates anytime.']
];
$('#fq').innerHTML = FAQS.map((f, i) => `
  <div>
    <button type="button" aria-expanded="${i === 0}" data-fi="${i}">
      <span>${f[0]}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
    </button>
    <div class="p${i === 0 ? ' o' : ''}"><div>${f[1]}</div></div>
  </div>
`).join('');
$$('#fq button').forEach(b => b.addEventListener('click', () => {
  const open = b.getAttribute('aria-expanded') === 'true';
  $$('#fq button').forEach(x => {
    x.setAttribute('aria-expanded', 'false');
    x.nextElementSibling.classList.remove('o');
  });
  if (!open) {
    b.setAttribute('aria-expanded', 'true');
    b.nextElementSibling.classList.add('o');
  }
}));

// ---------- CONTACT QUICK ACTIONS & DIRECT SUPABASE FORM ----------
$('#qk').innerHTML = `
  <div class="row"><span>WhatsApp · +91 83693 95590</span><a class="btn s" href="https://wa.me/${CONTACT.wa}" target="_blank" rel="noopener">Chat ↗</a></div>
  <div class="row"><span>Phone · ${CONTACT.wa2}</span><button class="btn g s" type="button" id="cpPh">Copy</button></div>
  <div class="row"><span>Email · ${CONTACT.mail}</span><a class="btn g s" href="mailto:${CONTACT.mail}">Email</a></div>
  ${CONTACT.cal ? `<div class="row"><span>Book a 15-min slot</span><a class="btn s" href="${CONTACT.cal}" target="_blank" rel="noopener">Pick a time ↗</a></div>` : ''}
`;
$('#cpPh').addEventListener('click', () => {
  const ta = document.createElement('textarea');
  ta.value = CONTACT.wa2;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast('Phone number copied'); } catch (_) { toast(CONTACT.wa2); }
  ta.remove();
});

const COOLDOWN_MS = 30000;
const COOLDOWN_KEY = 'duodomain_last_submit';
let cooldownTimer = null;

function getCooldownRemaining() {
  try {
    const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
    if (!last) return 0;
    const diff = COOLDOWN_MS - (Date.now() - last);
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  } catch (_) {
    return 0;
  }
}

function startCooldownUI() {
  const btn = $('#subBtn');
  if (!btn) return;
  clearInterval(cooldownTimer);

  const tick = () => {
    const rem = getCooldownRemaining();
    if (rem > 0) {
      btn.disabled = true;
      btn.textContent = `Wait ${rem}s...`;
    } else {
      clearInterval(cooldownTimer);
      btn.disabled = false;
      btn.textContent = 'Send inquiry';
    }
  };

  tick();
  if (getCooldownRemaining() > 0) {
    cooldownTimer = setInterval(tick, 1000);
  }
}

startCooldownUI();

$('#f').addEventListener('submit', async ev => {
  ev.preventDefault();
  $('#en').textContent = '';
  $('#ee').textContent = '';
  $('#em').textContent = '';

  // 1. Honeypot check: silently fake success for bots without calling Supabase
  const hpVal = $('#hpWebsite') ? $('#hpWebsite').value.trim() : '';
  if (hpVal) {
    $('#f').style.display = 'none';
    $('#ok').classList.add('show');
    return;
  }

  // 2. 30-second submit cooldown check
  const remSec = getCooldownRemaining();
  if (remSec > 0) {
    const msg = `Please wait ${remSec}s before sending another inquiry.`;
    $('#em').textContent = msg;
    toast(msg);
    startCooldownUI();
    return;
  }

  const name = $('#n').value.trim();
  const email = $('#e').value.trim();
  const phone = $('#p').value.trim();
  const project_type = $('#t').value;
  const message = $('#m').value.trim();

  let valid = true;
  if (!name) { $('#en').textContent = 'Please enter your name.'; valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#ee').textContent = 'Please enter a valid email.'; valid = false; }
  $('#ep').textContent = '';
  const phoneDigits = phone.replace(/\D/g, '');
  if (phone && (phoneDigits.length < 10 || phoneDigits.length > 13)) { $('#ep').textContent = 'Please enter a valid phone number (or leave it blank).'; valid = false; }
  if (!message) { $('#em').textContent = 'Please tell us briefly about your project.'; valid = false; }
  if (!valid) return;

  const btn = $('#subBtn');
  btn.disabled = true;
  btn.textContent = 'Sending...';

  const payload = { name, email, phone, project_type, estimate: '', message };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error('Supabase insert failed');

    try {
      sessionStorage.setItem('duodomain_inquiry', JSON.stringify(payload));
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch (_) {}

    startCooldownUI();
    $('#f').style.display = 'none';
    $('#ok').classList.add('show');
    toast('Inquiry saved! Opening assistant...');

    if (typeof window.ddPersonalizeBot === 'function') {
      window.ddPersonalizeBot(payload, true);
    }
  } catch (_) {
    btn.disabled = false;
    btn.textContent = 'Send inquiry';
    toast('Could not send right now — try WhatsApp or Email');
    const waText = encodeURIComponent(`Hi DuoDomain, I'm ${name} (${project_type}). ${message}`);
    $('#em').innerHTML = `Could not submit right now. <a href="https://wa.me/${CONTACT.wa}?text=${waText}" target="_blank" rel="noopener" style="text-decoration:underline;color:var(--accent-1)">Send on WhatsApp ↗</a> or <a href="mailto:${CONTACT.mail}" style="text-decoration:underline;color:var(--accent-1)">Email us</a>.`;
  }
});

// ---------- CONTACT FORM: WORK EVEN WHEN BROWSER BLOCKS NATIVE SUBMIT (sandboxed previews) ----------
$('#subBtn').addEventListener('click', e => {
  e.preventDefault();
  $('#f').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
});

// ---------- BOOKING LINK IN CHATBOT + ESC CLOSES MOBILE MENU ----------
if (CONTACT.cal) {
  const bookRule = BOT_CONFIG.rules.find(r => r.keys.includes('book free call'));
  if (bookRule) bookRule.action = { label: 'Pick a time slot ↗', href: CONTACT.cal, external: true };
}
const closeMenu = () => {
  $('#nav').classList.remove('open');
  $('#bg').setAttribute('aria-expanded', 'false');
};
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
// tap outside the open mobile menu closes it
document.addEventListener('click', e => {
  if ($('#nav').classList.contains('open') && !e.target.closest('#nav') && !e.target.closest('#bg')) closeMenu();
});
// no stale nav highlight while the hero is on screen
addEventListener('scroll', () => {
  if (scrollY < 240) $$('#nav a').forEach(a => a.classList.remove('on'));
}, { passive: true });

// ---------- SCROLL REVEAL (fade-up) ----------
if (!reduce && 'IntersectionObserver' in window) {
  const rvIo = new IntersectionObserver(entries => entries.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); rvIo.unobserve(x.target); }
  }), { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });
  $$('section .eyebrow, section h2, section .lead, .s-grid, .fo-grid, .tl, .faq, #f, .qk').forEach(el => {
    el.classList.add('rv');
    rvIo.observe(el);
  });
}

// ---------- NAV SCROLL HIGHLIGHT ----------
const io = new IntersectionObserver(en => en.forEach(x => {
  if (x.isIntersecting) {
    $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id));
  }
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => io.observe(s));

// ---------- CUSTOM CENTERED CURSOR (Desktop Pointer Only) ----------
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const cur = $('#cur');
  addEventListener('mousemove', e => {
    cur.style.opacity = '1';
    cur.style.left = e.clientX + 'px';
    cur.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; });
  document.addEventListener('mouseover', e => {
    cur.classList.toggle('big', Boolean(e.target.closest('a,button,label,input,select,textarea,[role="button"]')));
  });
}

// ---------- MAGNETIC BUTTONS (Desktop Pointer Only) ----------
if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $$('.mag').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

// ---------- 1PX BORDER SPOTLIGHT GLOW (Services & Process Cards) ----------
if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $$('.sv, .st').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
    });
  });
}

// ---------- TEXT SCRAMBLE / DECODE EFFECT (Logo, Nav Links & Eyebrows) ----------
(() => {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';
  $$('.logo, [data-scramble]').forEach(el => {
    const orig = el.textContent.trim();
    let rafId = null;

    const scramble = () => {
      if (reduce) return;
      cancelAnimationFrame(rafId);
      const start = performance.now();
      const duration = 260;

      const step = now => {
        const p = Math.min(1, (now - start) / duration);
        const lockedCount = Math.floor(p * orig.length);
        let out = '';
        for (let i = 0; i < orig.length; i++) {
          const ch = orig[i];
          out += (ch === ' ' || i < lockedCount) ? ch : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        el.textContent = out;
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else if (el.classList.contains('logo')) {
          el.innerHTML = 'Duo<b>Domain</b>';
        } else {
          el.textContent = orig;
        }
      };
      rafId = requestAnimationFrame(step);
    };

    el.addEventListener('pointerenter', scramble);
  });
})();

// ---------- PERSONALIZED ANIMATED MASCOT CHATBOT ----------
(() => {
  const chatToggle = $('#chatToggle');
  const chatBox = $('#chatBox');
  const chatClose = $('#chatClose');
  const chatChips = $('#chatChips');
  const chatMsgs = $('#chatMsgs');
  const chatForm = $('#chatForm');
  const chatInput = $('#chatInput');

  let currentLead = null;
  try {
    const saved = sessionStorage.getItem('duodomain_inquiry');
    if (saved) currentLead = JSON.parse(saved);
  } catch (_) {}

  const firstName = lead => (lead && lead.name ? lead.name.trim().split(/\s+/)[0] : 'there');
  const shortMsg = msg => {
    const clean = (msg || '').trim();
    return clean.length > 90 ? clean.slice(0, 87) + '...' : clean;
  };
  const buildLeadWaUrl = (lead, extra) => {
    const base = lead
      ? `Hi DuoDomain, I'm ${lead.name} (${lead.project_type}). Requirements: ${shortMsg(lead.message)}`
      : 'Hi DuoDomain, ';
    return `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(extra ? base + ' — ' + extra : base)}`;
  };

  const scrollBottom = () => { chatMsgs.scrollTop = chatMsgs.scrollHeight; };

  const getPersonalGreeting = lead => {
    const fn = firstName(lead);
    const req = shortMsg(lead.message);
    return `Hi ${fn}! 👋 We received your ${lead.project_type} inquiry.${req ? ` I noted: "${req}".` : ''} Want to check next steps, timeline, or continue on WhatsApp?`;
  };

  const renderChips = list => {
    chatChips.innerHTML = '';
    list.forEach(label => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'cb-chip';
      chip.textContent = label;
      chip.addEventListener('click', () => handleQuery(label));
      chatChips.appendChild(chip);
    });
  };

  const appendBubble = (text, who, action) => {
    const bubble = document.createElement('div');
    bubble.className = 'cb-m ' + who;
    const p = document.createElement('div');
    p.textContent = text;
    bubble.appendChild(p);

    if (action && action.href) {
      const a = document.createElement('a');
      a.className = 'cb-act';
      a.href = action.href;
      a.textContent = action.label;
      if (action.external) { a.target = '_blank'; a.rel = 'noopener'; }
      else { a.addEventListener('click', () => setOpen(false)); }
      bubble.appendChild(a);
    }
    chatMsgs.appendChild(bubble);
    scrollBottom();
  };

  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const findReply = query => {
    const clean = query.toLowerCase().trim();

    if (currentLead) {
      const fn = firstName(currentLead);
      const req = shortMsg(currentLead.message);
      if (/my inquiry|inquiry details|details|submitted|requirement|mera|kya bheja|summary/i.test(clean)) {
        return {
          reply: `Here’s what we saved for you, ${fn}: ${currentLead.project_type}. Requirement: "${req}".`,
          action: { label: 'Send on WhatsApp ↗', href: buildLeadWaUrl(currentLead), external: true }
        };
      }
      if (/next step|next steps|ab kya|what next|process|kab reply|reply/i.test(clean)) {
        return {
          reply: `${fn}, our founders have your ${currentLead.project_type} inquiry and will reply within 1 working day. Want a faster response? Tap below to message us on WhatsApp with your details pre-filled.`,
          action: { label: 'Continue on WhatsApp ↗', href: buildLeadWaUrl(currentLead), external: true }
        };
      }
      if (/send on whatsapp|whatsapp/i.test(clean)) {
        return {
          reply: `Ready to go, ${fn}! Tap below to open WhatsApp with your ${currentLead.project_type} details pre-filled.`,
          action: { label: 'Open WhatsApp ↗', href: buildLeadWaUrl(currentLead), external: true }
        };
      }
    }

    let best = null, bestScore = 0;
    for (const rule of BOT_CONFIG.rules) {
      let score = 0;
      for (const k of rule.keys) {
        if (clean === k) score += k.length * 3 + 20;
        else if (new RegExp(`(^|\\W)${escapeRegex(k)}($|\\W)`, 'i').test(clean)) score += k.length * 2 + 10;
        else if (k.length >= 4 && clean.includes(k)) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = rule; }
    }

    if (best) {
      if (currentLead) {
        return { reply: `${firstName(currentLead)}, for your ${currentLead.project_type}: ${best.reply}`, action: best.action };
      }
      return best;
    }

    return {
      reply: currentLead
        ? `Got it, ${firstName(currentLead)}! Let our founders answer that for your ${currentLead.project_type} directly on WhatsApp.`
        : BOT_CONFIG.fallback,
      action: { label: 'Ask on WhatsApp ↗', href: buildLeadWaUrl(currentLead, query), external: true }
    };
  };

  const handleQuery = raw => {
    const q = raw.trim();
    if (!q) return;
    appendBubble(q, 'usr');
    chatInput.value = '';
    const match = findReply(q);
    setTimeout(() => appendBubble(match.reply, 'bot', match.action), reduce ? 0 : 180);
  };

  const setOpen = open => {
    chatBox.classList.toggle('open', open);
    chatBox.setAttribute('aria-hidden', String(!open));
    chatToggle.setAttribute('aria-expanded', String(open));
    if (open) { scrollBottom(); setTimeout(() => chatInput.focus(), 80); }
  };

  const activatePersonalMode = (lead, autoOpen) => {
    currentLead = lead;
    chatMsgs.innerHTML = '';
    renderChips(['My inquiry details', 'Next steps?', 'Timeline?', 'Send on WhatsApp']);
    appendBubble(getPersonalGreeting(lead), 'bot', {
      label: 'Continue on WhatsApp ↗',
      href: buildLeadWaUrl(lead),
      external: true
    });
    if (autoOpen) setTimeout(() => setOpen(true), 600);
  };

  if (currentLead && currentLead.name) {
    activatePersonalMode(currentLead, false);
  } else {
    renderChips(BOT_CONFIG.chips);
    appendBubble(BOT_CONFIG.greeting, 'bot', null);
  }

  window.ddPersonalizeBot = (lead, autoOpen = true) => activatePersonalMode(lead, autoOpen);

  chatToggle.addEventListener('click', () => setOpen(!chatBox.classList.contains('open')));
  chatClose.addEventListener('click', () => setOpen(false));
  chatForm.addEventListener('submit', e => { e.preventDefault(); handleQuery(chatInput.value); });
  // Sandboxed previews (no allow-forms) never fire "submit", so also listen on the send button's click.
  // Pressing Enter in the input triggers this click too, and preventDefault stops a double submit.
  $('.cb-send').addEventListener('click', e => { e.preventDefault(); handleQuery(chatInput.value); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && chatBox.classList.contains('open')) setOpen(false); });
})();