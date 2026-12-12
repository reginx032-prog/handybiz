if (location.hash === '#pakiety') location.replace('#oferta');

// Let the browser reach the linked section before cleaning the homepage URL.
// A trailing '#' is only visible in href, not in location.hash.
function clearHomeFragment() {
  const { href } = location;
  const fragment = href.indexOf('#');
  if (fragment !== -1) history.replaceState(history.state, '', href.slice(0, fragment));
}
window.addEventListener('pageshow', clearHomeFragment);
window.addEventListener('hashchange', clearHomeFragment);

/* ── CANVAS PARTICLE NETWORK ── */
(function () {
  const c = document.getElementById('canvas-bg');
  if (!c) return;

  const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
  const isNarrow = window.innerWidth < 768;
  if (isCoarse || isNarrow) {
    c.style.display = 'none';
    return;
  }

  const x = c.getContext('2d');
  if (!x) return;
  let W, H, pts, raf;
  let mx = -9999, my = -9999;
  let pageScale = 1;
  let lastFrame = 0;
  let resizeTimer;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const targetFrameMs = reduceMotion ? 1000 / 12 : 1000 / 30;

  const CFG = {
    n: 90,
    dist: 158,
    spd: 0.26,
    mouseR: 230,
    mouseF: 0.011,
  };

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    pageScale = c.currentCSSZoom || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-ui-scale')) || 1;
    W = window.innerWidth / pageScale;
    H = window.innerHeight / pageScale;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * pageScale;
    c.width = Math.floor(W * dpr);
    c.height = Math.floor(H * dpr);
    c.style.width = `${W}px`;
    c.style.height = `${H}px`;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function mkPt() {
    const accent = Math.random() < 0.07;
    return {
      x: rnd(0, W), y: rnd(0, H),
      vx: rnd(-CFG.spd, CFG.spd),
      vy: rnd(-CFG.spd, CFG.spd),
      r: rnd(1, accent ? 2.6 : 1.9),
      op: rnd(0.2, accent ? 0.75 : 0.45),
      accent,
      ph: rnd(0, Math.PI * 2),
      ps: rnd(0.008, 0.022),
    };
  }

  function pointCount() {
    if (reduceMotion) return 28;
    if (window.innerWidth < 520) return 42;
    if (window.innerWidth < 900) return 58;
    return CFG.n;
  }

  function init() { resize(); pts = Array.from({ length: pointCount() }, mkPt); }

  function orbs() {
    [[W * 0.12, H * 0.2, 340, 'rgba(74,158,255,0.02)'],
     [W * 0.88, H * 0.75, 420, 'rgba(200,169,110,0.016)'],
     [W * 0.5,  H * 0.08, 300, 'rgba(255,255,255,0.01)']].forEach(([ox, oy, or_, col]) => {
      const g = x.createRadialGradient(ox, oy, 0, ox, oy, or_);
      g.addColorStop(0, col);
      g.addColorStop(1, 'transparent');
      x.fillStyle = g;
      x.beginPath(); x.arc(ox, oy, or_, 0, Math.PI * 2); x.fill();
    });
  }

  function lines() {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const p = pts[i], q = pts[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const squared = dx * dx + dy * dy;
        if (squared > CFG.dist * CFG.dist) continue;
        const d = Math.sqrt(squared);
        const a = (1 - d / CFG.dist) * (p.accent || q.accent ? 0.18 : 0.1);
        x.strokeStyle = p.accent || q.accent
          ? `rgba(200,169,110,${a})`
          : `rgba(255,255,255,${a})`;
        x.lineWidth = p.accent || q.accent ? 0.8 : 0.5;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
      }
    }
  }

  function nodes() {
    pts.forEach(p => {
      p.ph += p.ps;
      const r = p.r * (1 + Math.sin(p.ph) * 0.28);
      if (p.accent) {
        const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 6);
        g.addColorStop(0, `rgba(200,169,110,${p.op * 0.35})`);
        g.addColorStop(1, 'transparent');
        x.fillStyle = g;
        x.beginPath(); x.arc(p.x, p.y, r * 6, 0, Math.PI * 2); x.fill();
      }
      x.fillStyle = p.accent ? `rgba(200,169,110,${p.op})` : `rgba(255,255,255,${p.op})`;
      x.beginPath(); x.arc(p.x, p.y, r, 0, Math.PI * 2); x.fill();
    });
  }

  function update() {
    pts.forEach(p => {
      const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
      if (d < CFG.mouseR) {
        const f = (1 - d / CFG.mouseR) * CFG.mouseF;
        p.vx += dx * f * 0.5; p.vy += dy * f * 0.5;
      }
      p.vx *= 0.999; p.vy *= 0.999;
      const s = Math.hypot(p.vx, p.vy), ms = CFG.spd * 2.5;
      if (s > ms) { p.vx = p.vx / s * ms; p.vy = p.vy / s * ms; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20;
      if (p.y > H + 20) p.y = -20;
    });
  }

  function draw(ts = 0) {
    if (document.hidden) {
      raf = 0;
      return;
    }
    if (ts - lastFrame < targetFrameMs) {
      raf = requestAnimationFrame(draw);
      return;
    }
    lastFrame = ts;
    x.clearRect(0, 0, W, H);
    orbs(); lines(); nodes();
    if (reduceMotion) { raf = 0; return; }
    update();
    raf = requestAnimationFrame(draw);
  }

  function restart() {
    if (raf) cancelAnimationFrame(raf);
    lastFrame = 0;
    init();
    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(restart, 180);
  }, { passive: true });
  window.addEventListener('pointermove', e => { mx = e.clientX / pageScale; my = e.clientY / pageScale; }, { passive: true });
  window.addEventListener('pointerleave', () => { mx = -9999; my = -9999; }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) {
      lastFrame = 0;
      raf = requestAnimationFrame(draw);
    }
  });

  init();
  raf = requestAnimationFrame(draw);
})();

// Keep one complete repeat beyond the viewport while the partner logos scroll.
(() => {
  if (!window.ResizeObserver) return;
  const viewport = document.querySelector('.hero-partners-viewport');
  const track = viewport.querySelector('.hero-partners-track');
  const [original, duplicate] = track.children;
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      track.style.animationPlayState = entry.isIntersecting ? '' : 'paused';
    });
    visibility.observe(viewport);
  }
  const observer = new ResizeObserver(() => {
    const groupWidth = original.getBoundingClientRect().width;
    if (!groupWidth) return;
    const count = Math.max(2, 1 + Math.ceil(viewport.getBoundingClientRect().width / groupWidth));
    while (track.children.length < count) track.append(duplicate.cloneNode(true));
    while (track.children.length > count) track.lastElementChild.remove();
    track.style.setProperty('--partner-list-count', count);
  });
  viewport.style.setProperty('--partner-list-min', '0px');
  observer.observe(viewport);
  observer.observe(original);
})();

/* ── NAVBAR ── */
const nav = document.getElementById('navbar');
nav.querySelector('a.nav-logo').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  clearHomeFragment();
  window.scrollTo({ top: 0 });
});

let scrollTicking = false;
let lastScrolled = false;
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    const shouldScrolled = currentScrollY > 24;
    if (shouldScrolled !== lastScrolled) {
      nav.classList.toggle('scrolled', shouldScrolled);
      lastScrolled = shouldScrolled;
    }
    const navInteractionOpen =
      document.body.classList.contains('offer-preview-open') ||
      document.getElementById('mob-nav').classList.contains('open');
    if (currentScrollY <= 24 || currentScrollY < lastScrollY || navInteractionOpen) {
      nav.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > nav.offsetHeight) {
      nav.classList.add('nav-hidden');
    }
    lastScrollY = currentScrollY;
    scrollTicking = false;
  });
}, { passive: true });

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactBenefits = window.matchMedia('(max-width: 1100px), (prefers-reduced-motion: reduce)');

// The dialog and the contact section share one form, including its validation and submission state.
(() => {
  const dialog = document.getElementById('talk-dialog');
  if (!dialog?.showModal) return;

  const launch = document.querySelector('.hero-talk');
  const video = dialog.querySelector('.talk-video');
  function syncTalkVideo() {
    if (!dialog.open || document.hidden || reducedMotion.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // The form remains readable on its dark background if playback is blocked.
    });
  }
  reducedMotion.addEventListener('change', syncTalkVideo);
  document.addEventListener('visibilitychange', syncTalkVideo);

  const form = document.getElementById('contact-form');
  const originalParent = form.parentElement;
  const { topic, message } = form.elements;
  const choices = dialog.querySelector('.talk-topics');
  const fields = dialog.querySelector('.talk-fields');
  const fallback = choices.querySelector('[value="nie-wiem"]');
  const topicGroup = topic.closest('.form-topic');
  const topicPosition = topicGroup.nextElementSibling;
  let placeholder;
  let defaultTopic;

  function syncChoices() {
    const choice = Array.from(choices.elements).find(input => input.value === topic.value);
    // Keep the full topic selector for inquiries that need a more specific option.
    choices.hidden = !choice;
    if (choice) choice.checked = true;
  }
  choices.addEventListener('change', event => {
    topic.value = event.target.value;
    topic.dispatchEvent(new Event('change', { bubbles: true }));
  });
  topic.addEventListener('change', () => {
    defaultTopic = false;
    syncChoices();
  });
  launch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) return;
    form.dispatchEvent(new Event('handybiz-form-move'));
    fields.append(form);
    form.prepend(topicGroup);
    defaultTopic = !topic.value;
    if (defaultTopic) topic.value = fallback.value;
    syncChoices();
    placeholder = message.placeholder;
    message.placeholder = document.documentElement.lang === 'en'
      ? 'What would you like to discuss?' : 'O czym chcesz porozmawiać?';
    dialog.showModal();
    syncTalkVideo();
    dialog.querySelector('.talk-layout').scrollTop = 0;
  });
  form.addEventListener('reset', () => {
    if (!dialog.open) return;
    defaultTopic = true;
    choices.hidden = false;
    fallback.checked = true;
    queueMicrotask(() => { if (dialog.open) topic.value = fallback.value; });
  });
  dialog.querySelector('.talk-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    syncTalkVideo();
    if (defaultTopic) topic.value = '';
    form.insertBefore(topicGroup, topicPosition);
    message.placeholder = placeholder;
    form.dispatchEvent(new Event('handybiz-form-move'));
    originalParent.append(form);
    launch.focus({ preventScroll: true });
  });
})();

/* ── LANGUAGE SWITCH ── */
const languageButtons = document.querySelectorAll('[data-lang-option]');
const originalTextNodes = new WeakMap();
const metaDescription = document.querySelector('meta[name="description"]');

function storageGet(key, fallback = '') {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage may be unavailable in private mode; the page should keep working.
  }
}

const pageMeta = {
  pl: {
    title: document.title,
    description: metaDescription?.content || '',
  },
  en: {
    title: 'AI agents and automation for B2B companies | HandyBiz',
    description: 'HandyBiz builds custom AI agents, automates work in your existing systems, builds websites and online stores, and supports businesses long term.',
  },
};

const translations = {
  ...handybizTranslations,
  "Budujemy dedykowane systemy dla Ciebie i automatyzujemy pracę": "We build custom systems for you and automate your work",
  "Polecają nas": "Recommended by",
  "Przewiń w dół": "Scroll down",
  "Porozmawiajmy o Twojej firmie": "Let’s talk about your business",
  "Pierwsza rozmowa jest bezpłatna i do niczego Cię nie zobowiązuje.": "Your first consultation is free, with no obligation.",
  "Opowiadasz, co chcesz usprawnić.": "Tell us what you’d like to improve.",
  "Wspólnie wybieramy rozwiązanie.": "We’ll choose a solution together.",
  "Przedstawiamy wycenę i plan działania.": "We’ll send you a quote and a plan.",
  "W czym możemy pomóc?": "How can we help?",
  "Wsparcie IT": "IT support",
  "Jeszcze nie wiem": "Not sure yet",
  "Poznaj agentów": "Meet the agents",
  "Sklepy B2B z cenami dla kontrahentów, sklepy B2C z płatnościami i dostawą oraz strony firmowe z formularzem wyceny.": "B2B stores with customer-specific pricing, B2C stores with online payments and delivery, and business websites with quote request forms.",
  "Zyskujesz wsparcie IT bez dodatkowego etatu. Wybierasz stałą opiekę lub pomoc przy konkretnym zadaniu.": "Get IT support without hiring a full-time employee. Choose ongoing support or help with a specific task.",
  "Tworzymy aplikacje do obsługi zleceń, zamówień i rezerwacji. Możemy je połączyć z Twoim CRM lub ERP.": "We build apps to manage jobs, orders and bookings. We can connect them to your CRM or ERP system.",
  "Za Twój marketing odpowiada jedna osoba. Tworzy treści, prowadzi kampanie i omawia z Tobą wyniki.": "One person manages your marketing. They create content, run campaigns and review the results with you.",
  "Najpierw rozmawiamy, potem wspólnie ustalamy plan działania.": "First we talk, then we agree on a plan together.",
  "Twój agent AI przejmuje powtarzalne zadania, a Ty zyskujesz czas.": "Your AI agent handles repetitive tasks, giving you more time.",
  "Strony i sklepy": "Websites and shops",
  "Partner i support": "Business support",
  "Uporządkowane procesy": "Streamlined processes",
  "Większa sprzedaż": "More sales",
  "Przewaga na rynku": "A competitive edge",
  "Partner biznesowy i support": "Business partnership and support",
  "Oferta": "Offer",
  "Raporty i panele danych": "Reports and data dashboards",
  "Doradztwo i opieka": "Consulting and support",
  "Aplikacje na miarę": "Apps built for",
  "Twojej firmy": "your business",
  "Skieruj budżet tam,": "Invest in the ads",
  "skąd przychodzą klienci": "that bring in customers",
  "Tworzymy aplikacje webowe i mobilne dla Twoich pracowników i klientów. Zaczynamy od tego, co chcesz im ułatwić. Na tej podstawie dobieramy funkcje i projektujemy ekrany.": "We build web and mobile apps for your employees and customers. We start with the tasks you want to make easier, then choose the features and design the screens around those needs.",
  "Dobieramy odbiorców, przygotowujemy treści i prowadzimy kampanie reklamowe. Sprawdzamy, z których reklam przychodzą zapytania i ile kosztuje pozyskanie kontaktu. Wiesz, które kampanie rozwijać, a które wyłączyć.": "We choose audiences, create content and run your campaigns. We track which ads bring in enquiries and how much each enquiry costs. You can decide which campaigns to expand and which to stop.",
  "01 / Systemy ERP i CRM": "01 / ERP and CRM systems",
  "Własny system zamiast": "Your own system",
  "rosnącego abonamentu": "without rising fees",
  "Budujemy ERP do obsługi zamówień i magazynu oraz CRM dla handlowców. Płacisz raz za wdrożenie, a kolejnych pracowników dodajesz bez opłat za konto. Ty decydujesz, co zmienić w systemie i komu zlecić jego rozwój.": "We build ERP systems for orders and inventory, and CRM tools for sales teams. You pay once for implementation and can add employees without a fee per account. You decide what to change and who develops the system.",
  "Własny system bez dopłat za kolejne konta. Ty wybierasz, kto go rozwija.": "Your own system with no fees for extra accounts. You choose who develops it.",
  "Klient porównuje ceny.": "Buyers compare prices.",
  "Pokaż, za co płaci": "Show what they get",
  "Budujemy sklepy B2B, w których odbiorcy hurtowi widzą swoje ceny i rabaty oraz zamawiają wiele produktów z jednej listy. W sklepach B2C klienci płacą BLIKIEM lub kartą i wybierają dostawę do domu lub punktu odbioru. Tworzymy też strony firmowe z opisem usług, galerią realizacji i formularzem wyceny.": "We build B2B stores where wholesale buyers see their own prices and discounts and can order multiple products from one list. In our B2C stores, customers can pay by BLIK or card and choose home delivery or a pickup point. We also build business websites with service descriptions, project galleries and quote request forms.",
  "Po wdrożeniu wiesz,": "Know who to call",
  "do kogo zadzwonić": "after launch",
  "Pomagamy Ci ustalić, które zmiany wdrożyć najpierw. Po uruchomieniu strony lub systemu zajmujemy się poprawkami, aktualizacjami i rozbudową. Gdy coś przestaje działać, zgłaszasz sprawę zespołowi, który zna Twój projekt.": "We help you decide which changes to make first. After your site or system goes live, we handle fixes, updates and new features. If something stops working, you can call the team that knows your project.",
  "Proces współpracy": "Cooperation process",
  "Prosty proces": "Simple process",
  "Realne efekty": "Real results",
  "Efekt współpracy": "Cooperation outcome",
  "Twoja wiadomość (opcjonalnie)": "Your message (optional)"
};

Object.assign(translations, {
  'Poznajemy firmę, sytuację i aktualne blokady działania. Bez zobowiązań i bez presji.': 'We get to know the company, the situation and current blockers. No obligation and no pressure.',
  'Spotkanie odbywa się online. Po umówieniu dostajesz link do rozmowy. Przygotuj mikrofon i pomyśl, co chcesz naprawić, usprawnić albo omówić.': 'The meeting takes place online. After booking, you receive a link to the call. Prepare a microphone and think about what you want to fix, improve or discuss.',
  'Szukamy realnych blokad wzrostu, strat oraz błędów. Analizujemy sytuację bez zgadywania.': 'We look for real growth blockers, losses and mistakes. We analyze the situation without guessing.',
  'Często diagnoza powstaje już podczas rozmowy. Przy trudniejszych tematach wracamy z nią po spotkaniu i sprawdzamy, co ma największy sens dla Twojej firmy.': 'The diagnosis often takes shape during the conversation. For more complex topics, we return with it after the meeting and check what makes the most sense for your company.',
  'Przygotowujemy konkretny plan, zakres działań i jasną wycenę dopasowaną do skali projektu.': 'We prepare a concrete plan, scope of work and clear quote matched to the scale of the project.',
  'Po rozmowie otrzymujesz prostą wycenę i proponowany zakres działań. Bez presji na decyzję od razu. Masz czas, żeby spokojnie ocenić współpracę.': 'After the conversation, you receive a simple quote and proposed scope of work. No pressure to decide immediately. You have time to calmly assess the cooperation.',
  'Realizujemy ustalone działania i doprowadzamy projekt do końca bez odkładania.': 'We carry out the agreed actions and bring the project to completion without delays.',
  'Po akceptacji przechodzimy do pracy. Tworzymy projekt, naprawiamy problem albo budujemy nowe rozwiązanie. Pokazujemy postęp i dowozimy efekt działający w praktyce.': 'After approval, we get to work. We create the project, fix the problem or build a new solution. We show progress and deliver an outcome that works in practice.',
});

const attributeTranslations = {
  alt: {
    'Symboliczna postać przyszłego agenta AI ze znakiem zapytania': 'A symbolic future AI agent with a question mark',
    'Jan, agent bezpieczeństwa': 'Jan, security agent',
    'Magda, agentka analizy trendów': 'Magda, trend analysis agent',
    'Tomasz, agent telefoniczny': 'Tomasz, phone agent',
    'Juliusz, agent social media': 'Juliusz, social media agent',
    'Ewa, wirtualna asystentka': 'Ewa, Virtual Assistant',
  },
  placeholder: {
    'Jan Kowalski': 'John Smith',
    'Nazwa firmy': 'Company name',
    'jan@firma.pl': 'john@company.com',
    'Wybierz temat, a przygotujemy treść wiadomości. Możesz też napisać własną.': 'Choose a topic to get a draft, or write your own message.',
  },
  'aria-label': {
    'Menu nawigacyjne': 'Navigation menu',
    'HANDYBIZ na Facebooku': 'HANDYBIZ on Facebook',
    'HANDYBIZ na Instagramie': 'HANDYBIZ on Instagram',
    'Wybierz język strony': 'Choose website language',
    'Zamknij formularz': 'Close form',
    'Nasi agenci AI': 'Our AI agents',
    'Wyzwania i odpowiedź HANDYBIZ': 'Challenges and the HANDYBIZ answer',
    'Korzyści usług HANDYBIZ': 'Benefits of HANDYBIZ services',
    'Wybierz obszar korzyści': 'Choose a benefits area',
    'Pozostałe usługi HANDYBIZ': 'Other HANDYBIZ services',
    'Wybierz usługę': 'Choose a service',
    'Strony i sklepy internetowe': 'Websites and online stores',
    'Strony internetowe': 'Websites',
    'Sklepy internetowe': 'Online stores',
    'Aplikacje webowe i mobilne': 'Web and mobile apps',
    'Marketing': 'Marketing',
    'Automatyzacja': 'Automation',
    'Partner biznesowy i support': 'Business partnership and support',
    'Linki prawne': 'Legal links',
  },
};

function getTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script, style, noscript')) return NodeFilter.FILTER_REJECT;
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function preserveWhitespace(original, replacement) {
  const start = original.match(/^\s*/)?.[0] || '';
  const end = original.match(/\s*$/)?.[0] || '';
  return `${start}${replacement}${end}`;
}

function normalizeText(value) {
  return value.trim().replace(/\s+/g, ' ');
}

function setLanguage(lang) {
  const nextLang = lang === 'en' ? 'en' : 'pl';
  if (document.documentElement.lang === nextLang) return;
  document.documentElement.lang = nextLang;
  document.title = pageMeta[nextLang].title;
  metaDescription?.setAttribute('content', pageMeta[nextLang].description);

  getTextNodes(document.body).forEach(node => {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const key = normalizeText(original);
    const translated = nextLang === 'en' && translations[key]
      ? preserveWhitespace(original, translations[key])
      : original;
    if (node.nodeValue !== translated) node.nodeValue = translated;
  });

  Object.entries(attributeTranslations).forEach(([attr, values]) => {
    document.querySelectorAll(`[${attr}]`).forEach(element => {
      const originalKey = `original${attr.replace(/(^|-)([a-z])/g, (_, __, letter) => letter.toUpperCase())}`;
      if (!element.dataset[originalKey]) element.dataset[originalKey] = element.getAttribute(attr);
      const original = element.dataset[originalKey];
      const translated = nextLang === 'en' && values[original] ? values[original] : original;
      if (element.getAttribute(attr) !== translated) element.setAttribute(attr, translated);
    });
  });

  languageButtons.forEach(button => {
    const isActive = button.dataset.langOption === nextLang;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  storageSet('handybiz-lang', nextLang);
  document.dispatchEvent(new Event('handybiz-language-change'));
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.langOption));
});
setLanguage(storageGet('handybiz-lang', 'pl'));

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revObs.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revObs.observe(el));
  const rows = document.querySelectorAll('.benefits-mobile-services li');
  const rowObserver = new IntersectionObserver(entries => {
    let order = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      rowObserver.unobserve(target);
      if (reducedMotion.matches) continue;
      target.style.setProperty('--row-delay', order++ * 100 + 'ms');
      target.classList.add('entering');
      target.addEventListener('animationend', () => {
        target.classList.remove('entering');
        target.style.removeProperty('--row-delay');
      }, { once: true });
    }
  });
  rows.forEach(row => rowObserver.observe(row));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

/* ── SMOOTH ANCHOR ── */
document.querySelectorAll('a[href^="#"]:not(.hero-talk, .hero-scroll)').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const t = document.querySelector(href);
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
  });
});

/* ── SERVICE SLIDER ── */
const serviceTrack = document.getElementById('service-track');
const serviceStage = document.getElementById('service-scroll-stage');
const serviceSlider = serviceTrack?.closest('.service-slider');
const serviceAgents = serviceTrack?.querySelectorAll('.agent-profile') || [];
const serviceRouteGuide = document.getElementById('service-route-guide');
const serviceRouteProgress = document.getElementById('service-route-progress');
const serviceRouteRunner = document.getElementById('service-route-runner');
const serviceDesktop = window.matchMedia('(min-width: 1101px) and (min-height: 761px) and (prefers-reduced-motion: no-preference)');
let routeLength;
let serviceScrollFrame = 0;
let previousRouteProgress;
let previousTranslate;

function updateServiceRoute(progress, enabled) {
  if (!serviceStage || previousRouteProgress === (enabled ? progress : -1)) return;
  previousRouteProgress = enabled ? progress : -1;
  serviceStage.classList.toggle('route-active', enabled);
  if (!enabled) {
    serviceStage.classList.remove('route-ending');
    serviceStage.classList.remove('route-fading');
    return;
  }
  if (!serviceRouteGuide || !serviceRouteProgress || !serviceRouteRunner) return;

  const traced = Math.max(0, Math.min(1, progress));
  serviceStage.classList.toggle('route-ending', traced > 0.91);
  serviceStage.classList.toggle('route-fading', traced > 0.985);
  serviceStage.style.setProperty('--service-route-progress', traced.toFixed(4));
  serviceRouteProgress.style.strokeDashoffset = String(1 - traced);
  routeLength ??= serviceRouteGuide.getTotalLength();
  const routePoint = serviceRouteGuide.getPointAtLength(routeLength * traced);
  serviceRouteRunner.setAttribute('cx', routePoint.x.toFixed(2));
  serviceRouteRunner.setAttribute('cy', routePoint.y.toFixed(2));
}

function updateServiceScroll() {
  if (!serviceTrack || !serviceStage || !serviceSlider || !serviceAgents.length || !serviceDesktop.matches) {
    if (previousRouteProgress === -1) return;
    previousTranslate = undefined;
    serviceTrack?.style.removeProperty('transform');
    updateServiceRoute(0, false);
    return;
  }
  const sliderStyles = getComputedStyle(serviceSlider);
  const stickyTop = parseFloat(sliderStyles.top) || 0;
  const travel = Math.max(1, serviceStage.offsetHeight - serviceSlider.offsetHeight - stickyTop);
  const uiScale = serviceSlider.currentCSSZoom || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-ui-scale')) || 1;
  const stageTop = serviceStage.getBoundingClientRect().top / uiScale;
  const progress = Math.max(0, Math.min(1, (stickyTop - stageTop) / travel));
  const leftGutter = parseFloat(sliderStyles.paddingLeft) || 0;
  const rightGutter = parseFloat(sliderStyles.paddingRight) || 0;
  const trackOrigin = leftGutter;
  const startOffset = Math.max(0, serviceSlider.clientWidth - rightGutter - serviceAgents[0].offsetWidth - trackOrigin);
  const endOffset = leftGutter - trackOrigin - (serviceTrack.scrollWidth - serviceAgents[serviceAgents.length - 1].offsetWidth);
  const translate = startOffset + (progress * (endOffset - startOffset));
  if (previousTranslate === translate && previousRouteProgress === progress) return;
  previousTranslate = translate;
  serviceTrack.style.transform = `translate3d(${translate}px,0,0)`;
  updateServiceRoute(progress, true);
}

function queueServiceScrollUpdate() {
  if (serviceScrollFrame) return;
  serviceScrollFrame = requestAnimationFrame(() => {
    updateServiceScroll();
    serviceScrollFrame = 0;
  });
}

function syncServiceScroll() {
  if (serviceDesktop.matches) window.addEventListener('scroll', queueServiceScrollUpdate, { passive: true });
  else window.removeEventListener('scroll', queueServiceScrollUpdate);
  updateServiceScroll();
}
window.addEventListener('resize', queueServiceScrollUpdate, { passive: true });
serviceDesktop.addEventListener('change', syncServiceScroll);
syncServiceScroll();

/* -- BENEFITS REEL -- */
const benefitsScroll = document.getElementById('benefits-scroll');
const benefitsHeading = document.querySelector('.benefits-heading');
const serviceShowcase = document.querySelector('.service-showcase');
const serviceServicesHeading = document.querySelector('.service-services-heading');
const serviceShowcaseCopy = document.querySelector('.service-showcase-copy');
const howSection = document.getElementById('jak-dzialamy');
const howHeading = document.querySelector('.how-heading');
const howHead = document.querySelector('.how-head');
const howTitleLines = document.querySelectorAll('.how-title-line');
const howCopyLines = document.querySelectorAll('.how-copy-line');
const howStepsWrap = document.querySelector('.how .steps');
const howSteps = document.querySelectorAll('.how .step');
const benefitPanels = document.querySelectorAll('.benefit-panel');
const benefitsTabs = document.querySelectorAll('[data-benefit-tab]');
const benefitsMenu = document.querySelector('.benefits-menu');
let benefitIndex = 0;
let benefitHoverTimer;
let benefitHeadingFrame = 0;
let howCopyFrame = 0;
let howCopyStart = 0;
let howCopyDone = false;
let howStepsTimer = 0;
let howStepsRunning = false;
let howStepsReverseRunning = false;
let howReverseHold = false;
let howLastScrollY = window.scrollY || window.pageYOffset || 0;

function prepareStepReadLines() {
  document.querySelectorAll('.step-desc, .step-note').forEach(textBlock => {
    if (textBlock.querySelector('.step-read-line')) return;
    const text = textBlock.textContent.trim();
    textBlock.textContent = '';
    const span = document.createElement('span');
    span.className = 'step-read-line';
    span.style.setProperty('--step-line-index', 0);
    span.textContent = text;
    textBlock.appendChild(span);
    textBlock.querySelectorAll('.step-read-line').forEach((line, index, allLines) => {
      line.style.setProperty('--step-line-order', index + 1);
      line.style.setProperty('--step-total-lines', allLines.length);
    });
  });
}

prepareStepReadLines();

function setScrollHeadingProgress(rect, heading, prefix) {
  if (!rect || !heading) return 0;
  if (reducedMotion.matches) {
    heading.style.setProperty(`--${prefix}-opacity`, '1');
    heading.style.setProperty(`--${prefix}-x`, '0px');
    heading.style.setProperty(`--${prefix}-blur`, '0px');
    return 1;
  }
  const viewport = window.innerHeight || document.documentElement.clientHeight || 1;
  const start = viewport * 0.96;
  const end = viewport * 0.48;
  const rawProgress = (start - rect.top) / Math.max(1, start - end);
  const progress = Math.max(0, Math.min(1, rawProgress));
  const eased = 1 - Math.pow(1 - progress, 3);
  const x = -340 * (1 - eased);
  const blur = 7 * (1 - eased);
  heading.style.setProperty(`--${prefix}-opacity`, eased.toFixed(3));
  heading.style.setProperty(`--${prefix}-x`, `${x.toFixed(1)}px`);
  heading.style.setProperty(`--${prefix}-blur`, `${blur.toFixed(2)}px`);
  return eased;
}

let staticTabs = false;
function setBenefitTabsProgress(rect) {
  if (!benefitsTabs.length) return;
  if (compactBenefits.matches) {
    if (staticTabs) return;
    staticTabs = true;
    benefitsTabs.forEach(tab => {
      tab.style.setProperty('--benefit-tab-opacity', '1');
      tab.style.setProperty('--benefit-tab-x', '0px');
      tab.style.setProperty('--benefit-tab-blur', '0px');
      tab.style.setProperty('--benefit-tab-scale', '1');
    });
    return;
  }
  staticTabs = false;
  if (!rect) return;
  const viewport = window.innerHeight || document.documentElement.clientHeight || 1;
  const start = viewport * 0.84;
  const end = viewport * 0.22;
  const rawProgress = (start - rect.top) / Math.max(1, start - end);
  const baseProgress = Math.max(0, Math.min(1, rawProgress));
  benefitsTabs.forEach((tab, index) => {
    const tabStart = index * 0.065;
    const tabProgress = Math.max(0, Math.min(1, (baseProgress - tabStart) / 0.48));
    const eased = tabProgress < 0.5
      ? 4 * tabProgress * tabProgress * tabProgress
      : 1 - Math.pow(-2 * tabProgress + 2, 3) / 2;
    const travel = Math.min(window.innerWidth * 0.78, 1120) - index * 34;
    const x = -travel * (1 - eased);
    const blur = 13 * (1 - eased);
    const scale = 0.94 + eased * 0.06;
    tab.style.setProperty('--benefit-tab-opacity', eased.toFixed(3));
    tab.style.setProperty('--benefit-tab-x', `${x.toFixed(1)}px`);
    tab.style.setProperty('--benefit-tab-blur', `${blur.toFixed(2)}px`);
    tab.style.setProperty('--benefit-tab-scale', scale.toFixed(3));
  });
}

function setServiceIntroProgress(rect, copy) {
  if (!rect || !copy) return 0;
  const parts = [
    ['label', 0, 0.58, 360, 8],
    ['title', 0.08, 0.72, 390, 9],
    ['sub', 0.18, 0.86, 330, 7],
  ];
  if (reducedMotion.matches) {
    parts.forEach(([name]) => {
      copy.style.setProperty(`--service-${name}-opacity`, '1');
      copy.style.setProperty(`--service-${name}-x`, '0px');
      copy.style.setProperty(`--service-${name}-blur`, '0px');
    });
    return 1;
  }
  const viewport = window.innerHeight || document.documentElement.clientHeight || 1;
  const start = viewport * 0.94;
  const end = viewport * 0.42;
  const rawProgress = (start - rect.top) / Math.max(1, start - end);
  const baseProgress = Math.max(0, Math.min(1, rawProgress));
  parts.forEach(([name, itemStart, itemEnd, travel, blurMax]) => {
    const itemProgress = Math.max(0, Math.min(1, (baseProgress - itemStart) / Math.max(0.01, itemEnd - itemStart)));
    const eased = itemProgress < 0.5
      ? 4 * itemProgress * itemProgress * itemProgress
      : 1 - Math.pow(-2 * itemProgress + 2, 3) / 2;
    const x = -travel * (1 - eased);
    const blur = blurMax * (1 - eased);
    copy.style.setProperty(`--service-${name}-opacity`, eased.toFixed(3));
    copy.style.setProperty(`--service-${name}-x`, `${x.toFixed(1)}px`);
    copy.style.setProperty(`--service-${name}-blur`, `${blur.toFixed(2)}px`);
  });
  return baseProgress;
}

function setSplitHowTitleProgress(section, rect, lines) {
  if (!section || !rect || !lines.length) return 0;
  if (reducedMotion.matches) {
    section.style.setProperty('--how-title-opacity', '1');
    section.style.setProperty('--how-title-blur', '0px');
    section.style.setProperty('--how-title-right-x', '0px');
    section.style.setProperty('--how-title-left-x', '0px');
    return 1;
  }
  const viewport = window.innerHeight || document.documentElement.clientHeight || 1;
  const start = viewport * 0.68;
  const end = viewport * 0.24;
  const rawProgress = (start - rect.top) / Math.max(1, start - end);
  const progress = Math.max(0, Math.min(1, rawProgress));
  const eased = progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  const travel = Math.min(window.innerWidth * 0.56, 860);
  const offset = travel * (1 - eased);
  const blur = 8 * (1 - eased);
  section.style.setProperty('--how-title-opacity', eased.toFixed(3));
  section.style.setProperty('--how-title-blur', `${blur.toFixed(2)}px`);
  section.style.setProperty('--how-title-right-x', `${offset.toFixed(1)}px`);
  section.style.setProperty('--how-title-left-x', `${(-offset).toFixed(1)}px`);
  return eased;
}

function resetHowCopyRead(lines) {
  if (!lines.length) return;
  if (howCopyFrame) cancelAnimationFrame(howCopyFrame);
  if (howStepsTimer) clearTimeout(howStepsTimer);
  howCopyFrame = 0;
  howStepsTimer = 0;
  howCopyStart = 0;
  howCopyDone = false;
  howStepsRunning = false;
  howStepsReverseRunning = false;
  howReverseHold = false;
  lines.forEach(line => line.style.setProperty('--how-copy-progress', '0%'));
  howStepsWrap?.style.setProperty('--steps-line-progress', '0');
  howSteps.forEach(step => step.classList.remove('is-active', 'is-hiding'));
}

function activateHowStep(index) {
  howSteps.forEach((step, stepIndex) => {
    step.classList.remove('is-hiding');
    step.classList.toggle('is-active', stepIndex <= index);
  });
  const progress = howSteps.length > 1 ? index / (howSteps.length - 1) : 1;
  howStepsWrap?.style.setProperty('--steps-line-progress', progress.toFixed(3));
}

function hideHowStep(index) {
  const step = howSteps[index];
  if (!step || !step.classList.contains('is-active')) return;
  step.classList.add('is-hiding');
  window.setTimeout(() => {
    step.classList.remove('is-active', 'is-hiding');
  }, 820);
}

function clearHowStepTimer() {
  if (howStepsTimer) clearTimeout(howStepsTimer);
  howStepsTimer = 0;
}

function startHowStepsSequence() {
  if (!howSteps.length || howStepsRunning) return;
  clearHowStepTimer();
  howStepsRunning = true;
  howStepsReverseRunning = false;
  howReverseHold = false;
  activateHowStep(0);
  let index = 1;
  const next = () => {
    if (index >= howSteps.length) {
      howStepsTimer = 0;
      return;
    }
    activateHowStep(index);
    index += 1;
      howStepsTimer = setTimeout(next, 620);
  };
  howStepsTimer = setTimeout(next, 620);
}

function hideHowCopyRead(lines) {
  if (!lines.length) return;
  if (howCopyFrame) cancelAnimationFrame(howCopyFrame);
  howCopyFrame = 0;
  howCopyStart = 0;
  howCopyDone = false;
  if (reducedMotion.matches) {
    lines.forEach(line => line.style.setProperty('--how-copy-progress', '0%'));
    return;
  }
  const duration = 820;
  let start = 0;
  const tick = (now) => {
    if (!start) start = now;
    const progress = Math.max(0, Math.min(1, (now - start) / duration));
    const eased = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    const percent = (1 - eased) * 100;
    lines.forEach((line, index) => {
      const stagger = index * 9;
      line.style.setProperty('--how-copy-progress', `${Math.max(0, percent - stagger).toFixed(1)}%`);
    });
    if (progress < 1) {
      howCopyFrame = requestAnimationFrame(tick);
    } else {
      howCopyFrame = 0;
    }
  };
  howCopyFrame = requestAnimationFrame(tick);
}

function startHowStepsReverseSequence() {
  if (!howSteps.length || howStepsReverseRunning || !howSteps[howSteps.length - 1].classList.contains('is-active')) return;
  clearHowStepTimer();
  howStepsRunning = false;
  howStepsReverseRunning = true;
  howReverseHold = true;
  hideHowCopyRead(howCopyLines);
  let index = howSteps.length - 1;
  const next = () => {
    if (index < 0) {
      howStepsWrap?.style.setProperty('--steps-line-progress', '0');
      howStepsReverseRunning = false;
      howStepsTimer = 0;
      return;
    }
    hideHowStep(index);
    const progress = howSteps.length > 1 ? (index - 1) / (howSteps.length - 1) : 0;
    howStepsWrap?.style.setProperty('--steps-line-progress', Math.max(0, progress).toFixed(3));
    index -= 1;
    howStepsTimer = setTimeout(next, 180);
  };
  howStepsTimer = setTimeout(next, 40);
}

function startHowCopyRead(lines) {
  if (!lines.length || howCopyDone || howCopyFrame) return;
  if (reducedMotion.matches) {
    lines.forEach(line => line.style.setProperty('--how-copy-progress', '100%'));
    howCopyDone = true;
    startHowStepsSequence();
    return;
  }
  const duration = 1350;
  const delay = 60;
  const tick = (now) => {
    if (!howCopyStart) howCopyStart = now + delay;
    const progress = Math.max(0, Math.min(1, (now - howCopyStart) / duration));
    lines.forEach((line, index) => {
      const lineStart = index * 0.42;
      const lineDuration = 0.58;
      const lineProgress = Math.max(0, Math.min(1, (progress - lineStart) / lineDuration));
      const eased = lineProgress < 0.5
        ? 2 * lineProgress * lineProgress
        : 1 - Math.pow(-2 * lineProgress + 2, 2) / 2;
      line.style.setProperty('--how-copy-progress', `${(eased * 100).toFixed(1)}%`);
    });
    if (progress < 1) {
      howCopyFrame = requestAnimationFrame(tick);
    } else {
      howCopyFrame = 0;
      howCopyDone = true;
      startHowStepsSequence();
    }
  };
  howCopyFrame = requestAnimationFrame(tick);
}

function updateBenefitHeadingScroll() {
  const currentScrollY = window.scrollY || window.pageYOffset || 0;
  const scrollDelta = currentScrollY - howLastScrollY;
  const scrollingUp = scrollDelta < -2;
  const scrollingDown = scrollDelta > 2;
  howLastScrollY = currentScrollY;
  // Read section positions together before updating animated styles.
  const benefitsRect = benefitsScroll?.getBoundingClientRect();
  const menuRect = compactBenefits.matches ? null : benefitsMenu?.getBoundingClientRect();
  const serviceRect = serviceShowcase?.getBoundingClientRect();
  const howRect = howSection?.getBoundingClientRect();
  const titleRect = howHead?.getBoundingClientRect();
  setScrollHeadingProgress(benefitsRect, benefitsHeading, 'benefit-heading');
  setBenefitTabsProgress(menuRect);
  setScrollHeadingProgress(serviceRect, serviceServicesHeading, 'service-heading');
  setServiceIntroProgress(serviceRect, serviceShowcaseCopy);
  setScrollHeadingProgress(howRect, howHeading, 'how-heading');
  const howTitleProgress = setSplitHowTitleProgress(howSection, titleRect, howTitleLines);
  const viewport = window.innerHeight || document.documentElement.clientHeight || 1;
  const howReverseZone = howRect && howRect.top < viewport * 0.78 && howRect.bottom > viewport * 0.2;
  if (scrollingDown) {
    howReverseHold = false;
  }
  if (scrollingUp && howReverseZone && howSteps[howSteps.length - 1]?.classList.contains('is-active')) {
    startHowStepsReverseSequence();
  } else if (howTitleProgress >= 0.985 && !howReverseHold) {
    startHowCopyRead(howCopyLines);
  } else if (howTitleProgress < 0.78) {
    resetHowCopyRead(howCopyLines);
  }
}

function queueBenefitHeadingScroll() {
  if (benefitHeadingFrame) return;
  benefitHeadingFrame = requestAnimationFrame(() => {
    updateBenefitHeadingScroll();
    benefitHeadingFrame = 0;
  });
}

function showBenefitPanel(index) {
  if (!benefitPanels.length) return;
  const nextIndex = Math.max(0, Math.min(benefitPanels.length - 1, index));
  if (nextIndex === benefitIndex && benefitPanels[nextIndex].classList.contains('is-active')) return;
  benefitPanels.forEach((panel, panelIndex) => {
    panel.classList.toggle('is-leaving', panelIndex === benefitIndex && panelIndex !== nextIndex);
    panel.classList.toggle('is-active', panelIndex === nextIndex);
    panel.setAttribute('aria-hidden', String(panelIndex !== nextIndex));
  });
  benefitsTabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === nextIndex;
    tab.classList.toggle('is-active', isActive);
  });
  benefitIndex = nextIndex;
}

benefitPanels.forEach((panel, index) => {
  panel.setAttribute('aria-hidden', String(index !== 0));
});
benefitsTabs.forEach((tab, index) => {
  tab.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(benefitHoverTimer);
    benefitHoverTimer = window.setTimeout(() => showBenefitPanel(index), 90);
  });
  const activate = () => {
    window.clearTimeout(benefitHoverTimer);
    showBenefitPanel(index);
  };
  tab.addEventListener('focus', activate);
});

window.addEventListener('scroll', queueBenefitHeadingScroll, { passive: true });
window.addEventListener('resize', queueBenefitHeadingScroll, { passive: true });
setTimeout(() => {
  updateBenefitHeadingScroll();
  serviceShowcaseCopy?.classList.add('service-intro-ready');
  requestAnimationFrame(updateBenefitHeadingScroll);
}, 380);
