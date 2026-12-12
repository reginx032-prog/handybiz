const pageNav = document.querySelector('nav');

function toggleMob() {
  const menu = document.getElementById('mob-nav');
  menu.classList.toggle('open');
  document.querySelector('.burger')?.setAttribute('aria-expanded', String(menu.classList.contains('open')));
  if (pageNav) pageNav.classList.remove('nav-hidden');
}

function closeMob() {
  document.getElementById('mob-nav').classList.remove('open');
  document.querySelector('.burger')?.setAttribute('aria-expanded', 'false');
}

const mobileNav = document.getElementById('mob-nav');
let navScrollTicking = false;
let lastScrollY = window.scrollY;
pageNav?.classList.toggle('has-scrolled', lastScrollY > 24);

window.addEventListener('scroll', () => {
  if (!pageNav || navScrollTicking) return;
  navScrollTicking = true;
  requestAnimationFrame(() => {
    const currentScrollY = window.scrollY;
    pageNav.classList.toggle('has-scrolled', currentScrollY > 24);
    const navInteractionOpen =
      document.body.classList.contains('offer-preview-open') ||
      (mobileNav && mobileNav.classList.contains('open'));
    if (currentScrollY <= 24 || currentScrollY < lastScrollY || navInteractionOpen) {
      pageNav.classList.remove('nav-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > pageNav.offsetHeight) {
      pageNav.classList.add('nav-hidden');
    }
    lastScrollY = currentScrollY;
    navScrollTicking = false;
  });
}, { passive: true });

const scrollItems = document.querySelectorAll('.scroll-in');
if ('IntersectionObserver' in window) {
  const scrollObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      scrollObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -44px 0px' });

  scrollItems.forEach(item => scrollObserver.observe(item));
} else {
  scrollItems.forEach(item => item.classList.add('is-visible'));
}

// Keep the decorative paths dormant on phones, including after rotating the screen.
const desktopLines = window.matchMedia('(min-width: 961px)');
const aiScrollLine = document.querySelector('.ai-scroll-line');
const aiScrollPath = aiScrollLine ? aiScrollLine.querySelector('.ai-scroll-path') : null;
const aiFaqSection = document.getElementById('faq') || document.querySelector('[data-scroll-line-target]');
if (aiScrollLine && aiScrollPath && aiFaqSection && !aiScrollLine.classList.contains('consultation-scroll-line')) {
  const lineLength = aiScrollPath.getTotalLength();
  const faqCurve = aiScrollLine.querySelector('.agents-faq-curve');
  const faqArrow = aiScrollLine.querySelector('.agents-faq-arrow');
  // Measure before the agents page adjusts the endpoint, so the earlier waves retain their scroll timing.
  const originalCurveLength = faqCurve ? faqCurve.getTotalLength() : 0;
  const markerEnd = aiScrollPath.getAttribute('data-marker-end');
  aiScrollLine.style.setProperty('--ai-line-length', lineLength);
  aiScrollPath.style.strokeDasharray = lineLength;
  aiScrollPath.style.strokeDashoffset = lineLength;
  if (markerEnd) aiScrollPath.setAttribute('marker-end', 'none');

  let start = 0;
  let distance = 1;
  let frame = 0;
  let lastProgress = -1;

  function measureLine() {
    if (!desktopLines.matches) return;
    const mainTop = aiScrollLine.parentElement.getBoundingClientRect().top + window.scrollY;
    const faqTop = aiFaqSection.getBoundingClientRect().top + window.scrollY;
    const scale = aiScrollLine.currentCSSZoom || parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--site-ui-scale')) || 1;
    aiScrollLine.style.height = `${Math.max(1900, faqTop - mainTop + window.innerHeight * 1.04) / scale}px`;
    start = mainTop - window.innerHeight * 1.18;
    distance = Math.max(1, faqTop - window.innerHeight * .58 - start);
    queueDraw();
  }

  function queueDraw() {
    if (desktopLines.matches && !frame) frame = requestAnimationFrame(drawLine);
  }

  function drawLine() {
    frame = 0;
    const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
    if (progress === lastProgress) return;
    lastProgress = progress;
    const drawn = (lineLength + originalCurveLength) * progress;
    aiScrollPath.style.strokeDashoffset = Math.max(0, lineLength - drawn);
    if (faqCurve && originalCurveLength) {
      const finalProgress = Math.max(0, (drawn - lineLength) / originalCurveLength);
      faqCurve.style.strokeDashoffset = 1 - finalProgress;
      faqCurve.style.visibility = finalProgress > 0 ? 'visible' : 'hidden';
      faqArrow.setAttribute('visibility', progress === 1 ? 'visible' : 'hidden');
    }
    if (markerEnd) aiScrollPath.setAttribute('marker-end', progress > .9 ? markerEnd : 'none');
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measureLine);
    observer.observe(aiScrollLine.parentElement);
    observer.observe(aiFaqSection);
    const hero = document.querySelector('.page > header');
    if (hero) observer.observe(hero);
  }
  window.addEventListener('load', measureLine, { once: true });
  function syncScrollLine() {
    if (desktopLines.matches) {
      window.addEventListener('scroll', queueDraw, { passive: true });
      measureLine();
    } else {
      window.removeEventListener('scroll', queueDraw);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  desktopLines.addEventListener('change', syncScrollLine);
  syncScrollLine();
  window.addEventListener('resize', measureLine);
}
